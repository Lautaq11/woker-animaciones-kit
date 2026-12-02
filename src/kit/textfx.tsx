import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Easing } from "remotion";
import { Sfx } from "./sfx";
import { Hi, ORANGE, WHITE, W, clamp, fontFamily } from "./style";

const riseEase = Easing.bezier(0.5, 0, 0.3, 1);

// ---------- "RiseText": estilo de texto de la referencia del usuario (Animación de texto.mp4) ----------
// Letra por letra: cada una entra con fundido y sube ~0.2 em con frenado suave. Toda la palabra sigue UNA curva
// in-out (la primera y la última letra entran lento, las del medio rápido) y el bloque se desliza a su lugar
// desde la derecha mientras se completa. Alterna con Title/Caption para dar variedad.
type Seg = { text: string; hi: boolean };
const toSegs = (children: React.ReactNode): Seg[] => {
  const out: Seg[] = [];
  React.Children.forEach(children, (c) => {
    if (typeof c === "string" || typeof c === "number") out.push({ text: String(c), hi: false });
    else if (React.isValidElement(c) && c.type === Hi) out.push({ text: String((c.props as { children: React.ReactNode }).children), hi: true });
    else if (React.isValidElement(c)) out.push(...toSegs((c.props as { children: React.ReactNode }).children));
  });
  return out;
};

export const RiseText: React.FC<{
  start: number; // segundos
  until?: number; // segundos: se desvanece desde acá
  x?: number;
  y?: number;
  size?: number;
  weight?: number;
  hiWeight?: number;
  color?: string;
  align?: "center" | "left"; // left: x es el borde izquierdo
  dur?: number; // duración total del reveal en segundos (por defecto según cantidad de letras: 0,73 s para 5)
  children: React.ReactNode;
}> = ({ start, until, x = 960, y = 540, size = 64, weight = W.regular, hiWeight, color = WHITE, dur, align = "center", children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - start;
  const segs = toSegs(children);
  const chars: { ch: string; hi: boolean }[] = segs.flatMap((s) => Array.from(s.text).map((ch) => ({ ch, hi: s.hi })));
  const n = chars.length;
  // Ajustado a la referencia (60 fps, error ~1–2 cuadros por letra): como el "range selector" de After Effects,
  // un único avance con curva (0.5,0,0.3,1) recorre la palabra; cada letra hace una rampa lineal que dura ~1,6 letras.
  // Resultado: la 1.ª letra entra lenta acelerando, las del medio rápido y la última frena.
  const D = dur ?? Math.min(1.6, 0.48 + 0.05 * n);
  const ov = Math.max(1.6, n * 0.3);
  const P = interpolate(t, [0, D], [0, 1], { ...clamp, easing: riseEase });
  const out = until === undefined ? 0 : interpolate(frame / fps, [until, until + 0.3], [0, 1], clamp);
  if (t < -0.01 || out >= 1) return null;
  const width = n * 0.6 * size;
  // deslizamiento del bloque hacia su lugar: proporcional en palabras cortas, con tope en frases largas
  const shift = Math.min(0.1 * width, 0.4 * size) * (1 - P);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${align === "left" ? "0" : "-50%"}, -50%) translateX(${shift}px)`,
        fontFamily,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.15,
        color,
        whiteSpace: "pre",
        letterSpacing: size * 0.015,
        opacity: 1 - out,
      }}
    >
      {chars.map((c, i) => {
        const e = Math.min(1, Math.max(0, (P * (n - 1 + ov) - i) / ov));
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: e,
              transform: `translateY(${(1 - e) * 0.35 * size}px)`,
              color: c.hi ? ORANGE : undefined,
              fontWeight: c.hi ? hiWeight ?? weight + 100 : undefined,
            }}
          >
            {c.ch}
          </span>
        );
      })}
    </div>
  );
};

// Demo para comparar con la referencia: fondo negro, "Texto" grande como en el video del usuario.
export const TextFxDemo: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(2)", transformOrigin: "0 0" }}>
      <RiseText start={2 / 60} x={960} y={540} size={200}>
        Texto
      </RiseText>
    </div>
  </AbsoluteFill>
);

// Muestra en chroma (cómo se ve en un clip real): frase con palabra clave naranja.
export const TextFxSample: React.FC = () => (
  <AbsoluteFill style={{ background: "#00FF00" }}>
    <Sfx at={0.2} s="tick" />
    <Sfx at={1.6} s="tick" />
    <div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(2)", transformOrigin: "0 0" }}>
      <RiseText start={0.2} until={3.2} x={960} y={470} size={84}>
        Ser el rey de <Hi>una sola cosa</Hi>
      </RiseText>
      <RiseText start={1.6} until={3.2} x={960} y={580} size={44} weight={W.light}>
        un solo producto o una sola categoría
      </RiseText>
    </div>
  </AbsoluteFill>
);
