import React from "react";
import { SfxTrack, type Cue } from "./sfx";
import { AbsoluteFill, Audio, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";

// Montserrat local: los mismos .ttf que el usuario tiene instalados (public/fonts), idéntica a su After Effects.
// Escala tipográfica del usuario: liviana. Títulos Medium (palabra clave SemiBold naranja),
// textos Regular (palabra clave Bold naranja), detalles Light. Nada de ExtraBold/Black.
export const fontFamily = "MontserratLocal";
export const W = { light: 300, regular: 400, medium: 500, semibold: 600, bold: 700 } as const;
const FONT_FILES: Record<number, string> = { 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold" };
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const handle = delayRender("Cargando Montserrat local");
  Promise.all(
    Object.entries(FONT_FILES).map(([weight, name]) =>
      new FontFace(fontFamily, `url(${staticFile(`fonts/Montserrat-${name}.ttf`)})`, { weight }).load().then((f) => {
        document.fonts.add(f);
      }),
    ),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
}

// Paleta medida sobre los renders de referencia
export const ORANGE = "#FF8A00";
export const ORANGE_DEEP = "#FF5A00";
export const WHITE = "#FFFFFF";
export const RED = "#FF2A2A";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.33, 1, 0.68, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

// Los glows leen una variable CSS: <BloomPass> la pisa con un filtro neutro para que,
// con motion blur, el brillo se aplique una sola vez sobre la imagen ya desenfocada.
export const whiteGlow = "var(--wg, drop-shadow(0 0 10px rgba(255,255,255,0.75)) drop-shadow(0 0 28px rgba(255,255,255,0.35)))";
export const orangeGlow = "var(--og, drop-shadow(0 0 8px rgba(255,138,0,0.8)) drop-shadow(0 0 26px rgba(255,90,0,0.45)))";

// Brillo global tipo "Glow" de After Effects: desenfoca la imagen y la suma encima,
// así cada elemento brilla en su propio color. Pensado para usarse fuera de CameraMotionBlur.
// `scale` = factor entre el diseño (1920) y la salida (3840 → 2).
export const BloomPass: React.FC<{ children: React.ReactNode; scale?: number }> = ({ children, scale = 2 }) => (
  <div
    style={
      {
        position: "absolute",
        inset: 0,
        "--wg": "opacity(1)",
        "--og": "opacity(1)",
        filter: "url(#bloomPass)",
      } as React.CSSProperties
    }
  >
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <filter id="bloomPass" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation={5 * scale} result="b1" />
        <feGaussianBlur in="SourceGraphic" stdDeviation={14 * scale} result="b2" />
        <feComponentTransfer in="b1" result="b1s">
          <feFuncA type="linear" slope={1.5} />
        </feComponentTransfer>
        <feComponentTransfer in="b2" result="b2s">
          <feFuncA type="linear" slope={0.9} />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode in="b2s" />
          <feMergeNode in="b1s" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </svg>
    {children}
  </div>
);

// Aparición con rebote (escala desde 0 con overshoot)
export const usePop = (start: number, damping = 11) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - start, fps, config: { damping, stiffness: 170, mass: 0.8 } });
};

export const useFade = (start: number, dur = 12) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: easeOut });
};

// Posiciona un hijo centrado en (x, y) con escala/opacidad
// Flotación sutil: las gráficas "respiran" en el espacio (activada por SegStage en los videos nuevos).
// `float` = false la apaga (p. ej. algo que va sobre una línea); un string comparte la misma fase
// entre piezas que tienen que moverse juntas (un local y su candado, p. ej.).
export const FloatCtx = React.createContext(false);
const hashStr = (k: string) => {
  let h = 2166136261;
  for (let i = 0; i < k.length; i++) h = Math.imul(h ^ k.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
};
export const useFloat = (key: string, enabled = true) => {
  const on = React.useContext(FloatCtx) && enabled;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!on) return { dx: 0, dy: 0, dr: 0 };
  const t = frame / fps;
  const h = hashStr(key);
  const period = 3.4 + h * 1.6; // 3.4–5 s por ciclo
  const ph = h * Math.PI * 2;
  return {
    dx: 3 * Math.sin((t * 2 * Math.PI) / (period * 1.37) + ph * 1.7),
    dy: 6 * Math.sin((t * 2 * Math.PI) / period + ph),
    dr: 0.7 * Math.sin((t * 2 * Math.PI) / (period * 1.21) + ph * 0.6),
  };
};

export const Place: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  rot?: number;
  float?: boolean | string;
  children: React.ReactNode;
}> = ({ x, y, scale = 1, opacity = 1, rot = 0, float = true, children }) => {
  const id = React.useId();
  const f = useFloat(typeof float === "string" ? float : id, float !== false);
  return (
    <div
      style={{
        position: "absolute",
        left: x + f.dx,
        top: y + f.dy,
        transform: `translate(-50%, -50%) rotate(${rot + f.dr}deg) scale(${scale})`,
        opacity,
      }}
    >
      {children}
    </div>
  );
};

// Contorno del cuerpo calcado del pictograma original del usuario (lienzo 620x800).
const PERSON_BODY =
  "M310.0 353.0 L344.0 355.5 L365.7 359.5 L381.1 363.5 L393.6 367.5 L404.5 371.5 L413.9 375.5 L422.5 379.5 L430.6 383.5 L437.7 387.5 L444.8 391.5 L451.0 395.5 L457.2 399.5 L462.9 403.5 L468.5 407.5 L473.8 411.5 L478.8 415.5 L483.8 419.5 L488.2 423.5 L492.8 427.5 L497.0 431.5 L501.1 435.5 L505.2 439.5 L509.1 443.5 L512.9 447.5 L516.6 451.5 L520.1 455.5 L523.4 459.5 L526.9 463.5 L530.0 467.5 L533.1 471.5 L536.1 475.5 L539.2 479.5 L542.0 483.5 L544.9 487.5 L547.7 491.5 L550.2 495.5 L552.9 499.5 L555.2 503.5 L557.9 507.5 L560.1 511.5 L562.4 515.5 L564.8 519.5 L567.0 523.5 L569.1 527.5 L571.1 531.5 L573.1 535.5 L575.2 539.5 L577.1 543.5 L579.0 547.5 L580.9 551.5 L582.7 555.5 L584.2 559.5 L586.0 563.5 L587.6 567.5 L589.1 571.5 L590.8 575.5 L592.1 579.5 L593.6 583.5 L595.0 587.5 L596.3 591.5 L597.7 595.5 L599.0 599.5 L600.1 603.5 L601.3 607.5 L602.5 611.5 L603.6 615.5 L604.8 619.5 L605.8 623.5 L606.8 627.5 L607.7 631.5 L608.5 635.5 L609.4 639.5 L610.2 643.5 L611.0 647.5 L611.9 651.5 L612.6 655.5 L613.2 659.5 L614.0 663.5 L614.6 667.5 L615.1 671.5 L615.8 675.5 L616.2 679.5 L616.8 683.5 L617.1 687.5 L617.6 691.5 L618.0 695.5 L618.3 699.5 L618.7 703.5 L618.9 707.5 L619.1 711.5 L619.3 715.5 L620.0 719.5 L620.0 723.5 L620.0 727.5 L620.0 731.5 L620.0 735.5 L620.0 739.5 L620.0 742.5 L616.5 748.7 L608.5 755.7 L600.5 760.4 L592.5 764.2 L584.5 767.6 L576.5 770.2 L568.5 772.9 L560.5 775.0 L552.5 777.1 L544.5 779.0 L536.5 780.8 L528.5 782.3 L520.5 783.9 L512.5 785.2 L504.5 786.6 L496.5 787.8 L488.5 788.9 L480.5 790.0 L472.5 791.0 L464.5 791.9 L456.5 792.9 L448.5 793.6 L440.5 794.2 L432.5 795.0 L424.5 795.8 L416.5 796.2 L408.5 796.9 L400.5 797.3 L392.5 797.8 L384.5 798.1 L376.5 798.6 L368.5 798.9 L360.5 799.1 L352.5 799.3 L344.5 800.0 L336.5 800.0 L328.5 800.0 L320.5 800.0 L312.5 800.0 L310.5 800.0 L307.5 800.0 L299.5 800.0 L291.5 800.0 L283.5 800.0 L275.5 800.0 L267.5 799.3 L259.5 799.1 L251.5 798.9 L243.5 798.6 L235.5 798.1 L227.5 797.8 L219.5 797.3 L211.5 796.9 L203.5 796.2 L195.5 795.8 L187.5 795.0 L179.5 794.2 L171.5 793.6 L163.5 792.9 L155.5 791.9 L147.5 791.0 L139.5 790.0 L131.5 788.9 L123.5 787.8 L115.5 786.6 L107.5 785.2 L99.5 783.9 L91.5 782.3 L83.5 780.8 L75.5 779.0 L67.5 777.1 L59.5 775.0 L51.5 772.9 L43.5 770.2 L35.5 767.6 L27.5 764.2 L19.5 760.4 L11.5 755.7 L3.5 748.7 L0.0 742.5 L0.0 739.5 L0.0 735.5 L0.0 731.5 L0.0 727.5 L0.0 723.5 L0.0 719.5 L0.7 715.5 L0.9 711.5 L1.1 707.5 L1.3 703.5 L1.7 699.5 L2.0 695.5 L2.4 691.5 L2.9 687.5 L3.2 683.5 L3.8 679.5 L4.2 675.5 L4.9 671.5 L5.4 667.5 L6.0 663.5 L6.8 659.5 L7.4 655.5 L8.1 651.5 L9.0 647.5 L9.8 643.5 L10.6 639.5 L11.5 635.5 L12.3 631.5 L13.2 627.5 L14.2 623.5 L15.2 619.5 L16.4 615.5 L17.5 611.5 L18.7 607.5 L19.9 603.5 L21.0 599.5 L22.3 595.5 L23.7 591.5 L25.0 587.5 L26.4 583.5 L27.9 579.5 L29.2 575.5 L30.9 571.5 L32.4 567.5 L34.0 563.5 L35.8 559.5 L37.3 555.5 L39.1 551.5 L41.0 547.5 L42.9 543.5 L44.8 539.5 L46.9 535.5 L48.9 531.5 L50.9 527.5 L53.0 523.5 L55.2 519.5 L57.6 515.5 L59.9 511.5 L62.1 507.5 L64.8 503.5 L67.1 499.5 L69.8 495.5 L72.3 491.5 L75.1 487.5 L78.0 483.5 L80.8 479.5 L83.9 475.5 L86.9 471.5 L90.0 467.5 L93.1 463.5 L96.6 459.5 L99.9 455.5 L103.4 451.5 L107.1 447.5 L110.9 443.5 L114.8 439.5 L118.9 435.5 L123.0 431.5 L127.2 427.5 L131.8 423.5 L136.2 419.5 L141.2 415.5 L146.2 411.5 L151.5 407.5 L157.1 403.5 L162.8 399.5 L169.0 395.5 L175.2 391.5 L182.3 387.5 L189.4 383.5 L197.5 379.5 L206.1 375.5 L215.5 371.5 L226.4 367.5 L238.9 363.5 L254.3 359.5 L276.0 355.5 Z";

// Degradés medidos del pictograma original: cabeza 252→223, cuerpo 206→146 (cada forma el suyo).
// tone="orange" = clientes / compradores / grupos de personas (se separan de dueños y empleados).
const PERSON_TONES = {
  white: { head: ["#FCFCFC", "#DFDFDF"], body: ["#D4D4D4", "#929292"] },
  orange: { head: ["#FFAA33", "#FF8A00"], body: ["#FF8A00", "#D95200"] },
} as const;

// Personaje pictograma: cabeza + cuerpo con proporciones exactas del usuario (lienzo 620x800).
// Los accesorios (children) van en una capa aparte con su propio glow: si compartieran el glow
// blanco, el naranja se ve lavado. Lleva un grano muy fino (dithering) para que el degradé no haga banding.
export const Person: React.FC<{
  size?: number;
  tone?: keyof typeof PERSON_TONES;
  head?: string;
  body?: string;
  accGlow?: string;
  children?: React.ReactNode;
  // cabeza móvil: look −1..1 (mira a izq/der), nod (px de lienzo, + = baja), tilt (grados)
  look?: number;
  nod?: number;
  tilt?: number;
  bodyAcc?: React.ReactNode; // accesorios del cuerpo (corbata…): no siguen a la cabeza
}> = ({ size = 300, tone = "white", head, body, accGlow = orangeGlow, children, look = 0, nod = 0, tilt = 0, bodyAcc }) => {
  const w = (size * 620) / 800;
  const c = PERSON_TONES[tone];
  const id = `p-${tone}`;
  const uid = React.useId().replace(/:/g, "");
  const ht = `translate(${look * 30} ${nod}) rotate(${tilt + look * 7} 310 340)`;
  return (
    <div style={{ position: "relative", width: w, height: size }}>
      <svg
        width={w}
        height={size}
        viewBox="0 0 620 800"
        style={{ overflow: "visible", filter: tone === "orange" ? orangeGlow : whiteGlow, display: "block" }}
      >
        <defs>
          <linearGradient id={`${id}-head`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="338">
            <stop offset="0" stopColor={c.head[0]} />
            <stop offset="1" stopColor={c.head[1]} />
          </linearGradient>
          <linearGradient id={`${id}-body`} gradientUnits="userSpaceOnUse" x1="0" y1="353" x2="0" y2="800">
            <stop offset="0" stopColor={c.body[0]} />
            <stop offset="1" stopColor={c.body[1]} />
          </linearGradient>
          <clipPath id={`p-shape-${uid}`}>
            <circle cx={310} cy={169} r={169} transform={ht} />
            <path d={PERSON_BODY} />
          </clipPath>
          <filter id="p-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={1} seed={7} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <circle cx={310} cy={169} r={169} fill={head ?? `url(#${id}-head)`} transform={ht} />
        <path d={PERSON_BODY} fill={body ?? `url(#${id}-body)`} />
        <rect x={0} y={0} width={620} height={800} filter="url(#p-grain)" clipPath={`url(#p-shape-${uid})`} opacity={0.07} style={{ mixBlendMode: "overlay" }} />
      </svg>
      {(children || bodyAcc) && (
        <svg
          width={w}
          height={size}
          viewBox="0 0 620 800"
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: accGlow }}
        >
          {/* Los accesorios se dibujan en "coordenadas de cabeza": cabeza = círculo (100,52) r46 */}
          {bodyAcc && <g transform={`translate(310 169) scale(${169 / 46}) translate(-100 -52)`}>{bodyAcc}</g>}
          {children && (
            <g transform={ht}>
              <g transform={`translate(310 169) scale(${169 / 46}) translate(-100 -52)`}>{children}</g>
            </g>
          )}
        </svg>
      )}
    </div>
  );
};

// Escenario de entrega estándar (decisión del usuario): fondo verde #00FF00 para keyear en post,
// sin ningún glow y con el audio del clip original para sincronizar. Los hijos se diseñan en 1920x1080.
export const ChromaStage: React.FC<{ audio: string; children: React.ReactNode; voice?: boolean; sfx?: Cue[] }> = ({
  audio,
  children,
  voice = true,
  sfx,
}) => (
  <AbsoluteFill
    style={
      { background: "#00FF00", "--wg": "opacity(1)", "--og": "opacity(1)", "--rg": "opacity(1)" } as React.CSSProperties
    }
  >
    {voice && <Audio src={staticFile(audio)} />}
    {sfx && <SfxTrack cues={sfx} />}
    <div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(2)", transformOrigin: "0 0", overflow: "hidden" }}>
      {children}
    </div>
  </AbsoluteFill>
);

// Segmento dentro de un video largo: sin fondo ni voz propia (los pone el master), con su pista de SFX.
// Encuadre de cada tramo (lo calcula el master midiendo dónde hay gráfica): escala alrededor de (x, y) y lo centra.
export type SegZoom = { s: number; x: number; y: number };
export const ZoomCtx = React.createContext<SegZoom | null>(null);

// Segmento dentro de un video largo: sin fondo ni voz propia (los pone el master), con su pista de SFX.
export const SegStage: React.FC<{ children: React.ReactNode; sfx?: Cue[] }> = ({ children, sfx }) => {
  const z = React.useContext(ZoomCtx);
  return (
    <AbsoluteFill style={{ "--wg": "opacity(1)", "--og": "opacity(1)", "--rg": "opacity(1)" } as React.CSSProperties}>
      {sfx && <SfxTrack cues={sfx} />}
      <div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(2)", transformOrigin: "0 0", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: z ? `${z.x}px ${z.y}px` : undefined,
            transform: z ? `translate(${960 - z.x}px, ${540 - z.y}px) scale(${z.s})` : undefined,
          }}
        >
          <FloatCtx.Provider value={false}>{children}</FloatCtx.Provider>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Título de lista: número naranja grande + título blanco + bajada
export const NumberTitle: React.FC<{
  start: number;
  num: string;
  title: string;
  sub?: React.ReactNode;
  x?: number;
  y?: number;
}> = ({ start, num, title, sub, x = 960, y = 540 }) => {
  const frame = useCurrentFrame();
  const n = usePop(start, 13);
  const chars = Math.floor(interpolate(frame, [start + 4, start + 4 + title.length * 1.2], [0, title.length], clamp));
  const subO = useFade(start + 10 + title.length, 10);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        display: "flex",
        alignItems: "center",
        gap: 14,
        fontFamily,
      }}
    >
      <div
        style={{
          fontSize: 150,
          fontWeight: W.semibold,
          lineHeight: 1,
          background: `linear-gradient(180deg, ${ORANGE} 0%, ${ORANGE_DEEP} 100%)`,
          WebkitBackgroundClip: "text",
          color: "transparent",
          filter: orangeGlow,
          transform: `scale(${n})`,
        }}
      >
        {num}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 70, fontWeight: W.medium, color: WHITE, filter: whiteGlow, whiteSpace: "nowrap", letterSpacing: 1 }}>
          {title.slice(0, chars)}
          <span style={{ opacity: 0 }}>{title.slice(chars)}</span>
        </div>
        {sub && (
          <div style={{ fontSize: 34, fontWeight: W.regular, color: WHITE, opacity: subO, marginTop: -4, marginLeft: 4 }}>{sub}</div>
        )}
      </div>
    </div>
  );
};

// Texto simple con glow, palabras en naranja con <O>
export const O: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: ORANGE, filter: orangeGlow }}>{children}</span>
);

export const GlowText: React.FC<{
  start: number;
  x: number;
  y: number;
  size?: number;
  weight?: number;
  children: React.ReactNode;
}> = ({ start, x, y, size = 64, weight = W.medium, children }) => {
  const p = usePop(start, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * p})`,
        opacity: Math.min(1, p * 1.3),
        fontFamily,
        fontWeight: weight,
        fontSize: size,
        color: WHITE,
        filter: whiteGlow,
        whiteSpace: "nowrap",
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
};

// Anillo punteado que se dibuja alrededor de algo (resaltado)
export const DashedRing: React.FC<{ start: number; x: number; y: number; rx: number; ry: number; color?: string }> = ({
  start,
  x,
  y,
  rx,
  ry,
  color = WHITE,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + 18], [0, 1], { ...clamp, easing: easeInOut });
  const spin = frame * 0.25;
  const circ = Math.PI * 2 * Math.sqrt((rx * rx + ry * ry) / 2);
  return (
    <svg
      style={{ position: "absolute", left: x - rx - 10, top: y - ry - 10, overflow: "visible", filter: whiteGlow }}
      width={rx * 2 + 20}
      height={ry * 2 + 20}
    >
      <ellipse
        cx={rx + 10}
        cy={ry + 10}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeDasharray={`10 9`}
        strokeDashoffset={-spin}
        style={{ clipPath: "none" }}
        opacity={p > 0 ? 0.9 : 0}
        pathLength={undefined}
        transform={`rotate(${-90 + spin * 0.2} ${rx + 10} ${ry + 10})`}
        mask={undefined}
      />
      <ellipse
        cx={rx + 10}
        cy={ry + 10}
        rx={rx + 2}
        ry={ry + 2}
        fill="none"
        stroke="black"
        strokeOpacity={0}
        strokeWidth={0}
        strokeDasharray={`${circ * p} ${circ}`}
      />
    </svg>
  );
};

// ---------- Tipografía del usuario ----------
// Palabra resaltada en naranja, un escalón más pesada que el texto que la rodea.
export const Hi: React.FC<{ children: React.ReactNode; weight?: number }> = ({ children, weight }) => (
  <span style={{ color: ORANGE, fontWeight: weight }}>{children}</span>
);

// Título: Medium blanco, palabra clave SemiBold naranja (<Hi>). Frase en minúscula, no mayúsculas.
export const Title: React.FC<{ start: number; until?: number; x?: number; y?: number; size?: number; children: React.ReactNode }> = ({
  start,
  until,
  x = 960,
  y = 150,
  size = 52,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = React.useContext(ZoomCtx);
  const inv = cam ? 1 / cam.s : 1;
  const p = spring({ frame: frame - Math.round(start * fps), fps, config: { damping: 16, stiffness: 140 } });
  const out = until === undefined ? 0 : interpolate(frame / fps, [until, until + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) translateY(${(1 - p) * 18}px) scale(${inv})`,
        opacity: Math.min(1, p * 1.2) * (1 - out),
        fontFamily,
        fontWeight: W.medium,
        fontSize: size,
        color: WHITE,
        filter: whiteGlow,
        whiteSpace: "nowrap",
        textAlign: "center",
      }}
    >
      <TitleWeights>{children}</TitleWeights>
    </div>
  );
};
const TitleWeights: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    {React.Children.map(children, (c) =>
      React.isValidElement(c) && c.type === Hi ? React.cloneElement(c as React.ReactElement<{ weight?: number }>, { weight: W.semibold }) : c,
    )}
  </>
);

// Texto / bajada: Regular blanco, palabra clave Bold naranja (<Hi>). Puede tener varias líneas.
export const Caption: React.FC<{ start: number; until?: number; x: number; y: number; size?: number; children: React.ReactNode }> = ({
  start,
  until,
  x,
  y,
  size = 30,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = React.useContext(ZoomCtx);
  const inv = cam ? 1 / cam.s : 1;
  const p = spring({ frame: frame - Math.round(start * fps), fps, config: { damping: 16, stiffness: 140 } });
  const out = until === undefined ? 0 : interpolate(frame / fps, [until, until + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) translateY(${(1 - p) * 14}px) scale(${inv})`,
        opacity: Math.min(1, p * 1.2) * (1 - out),
        fontFamily,
        fontWeight: W.regular,
        fontSize: size,
        lineHeight: 1.2,
        color: WHITE,
        filter: whiteGlow,
        textAlign: "center",
        whiteSpace: "pre-line",
      }}
    >
      {React.Children.map(children, (c) =>
        React.isValidElement(c) && c.type === Hi ? React.cloneElement(c as React.ReactElement<{ weight?: number }>, { weight: W.bold }) : c,
      )}
    </div>
  );
};

// Globo de diálogo: rectángulo con esquinas redondeadas y cola hacia quien habla.
// tail = "left" | "right" (lado del que sale la cola, abajo). Texto Regular blanco, palabra clave con <Hi>.
export const SpeechBubble: React.FC<{
  start: number;
  end: number;
  x: number;
  y: number;
  w?: number;
  tail?: "left" | "right";
  size?: number;
  children: React.ReactNode;
}> = ({ start, end, x, y, w = 400, tail = "left", size = 30, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < start - 0.02 || t > end + 0.3) return null;
  const p = spring({ frame: frame - Math.round(start * fps), fps, config: { damping: 13, stiffness: 190 } });
  const out = interpolate(t, [end, end + 0.25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sc = Math.min(1, p);
  const tx = tail === "left" ? 46 : w - 46;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y,
        width: w,
        transform: `translateY(-100%) scale(${sc})`,
        transformOrigin: `${tx}px 100%`,
        opacity: 1 - out,
      }}
    >
      <div
        style={{
          position: "relative",
          border: `4px solid ${WHITE}`,
          borderRadius: 22,
          padding: "16px 22px",
          fontFamily,
          fontWeight: W.regular,
          fontSize: size,
          lineHeight: 1.25,
          color: WHITE,
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        {React.Children.map(children, (c) =>
          React.isValidElement(c) && c.type === Hi ? React.cloneElement(c as React.ReactElement<{ weight?: number }>, { weight: W.bold }) : c,
        )}
      </div>
      <svg width={w} height={30} style={{ display: "block", marginTop: -4, overflow: "visible" }}>
        <path d={tail === "left" ? `M${tx - 16} 0 L${tx - 22} 26 L${tx + 10} 0` : `M${tx + 16} 0 L${tx + 22} 26 L${tx - 10} 0`} fill="none" stroke={WHITE} strokeWidth={4} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
