import React from "react";
import { AbsoluteFill, Audio, interpolateColors, staticFile } from "remotion";
import { SfxTrack, type Cue } from "./sfx";
import { ORANGE, ORANGE_DEEP, WHITE, fontFamily, W } from "./style";
import { lp } from "./icons";

// ---------- Escenario chroma: chroma #00FF00, sin glow, voz del video original desde `start` ----------
export const TxStage: React.FC<{ start: number; voice: boolean; picture: boolean; sfx?: Cue[]; audio?: string; children: React.ReactNode }> = ({
  start,
  voice,
  picture,
  sfx,
  audio = "voz.m4a",
  children,
}) => (
  <AbsoluteFill style={{ background: picture ? "#00FF00" : "#000", "--wg": "opacity(1)", "--og": "opacity(1)", "--rg": "opacity(1)" } as React.CSSProperties}>
    {voice && <Audio src={staticFile(audio)} startFrom={Math.round(start * 60)} />}
    {sfx && <SfxTrack cues={sfx} />}
    {picture && (
      <div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(2)", transformOrigin: "0 0", overflow: "hidden" }}>
        {children}
      </div>
    )}
  </AbsoluteFill>
);

const DARK = "#2A0C00";
export const GREY = "#9C9C9C";

// ---------- Pilar hexagonal (prisma visto levemente desde arriba) ----------
// Origen = centro de la base (hexágono del piso). `h` = altura actual (crece desde 0: el pilar se extruye del piso).
export const K = 0.32; // aplastamiento de la vista
const S60 = Math.sin(Math.PI / 3);
const hex = (r: number, k = K) => [0, 1, 2, 3, 4, 5].map((i) => [r * Math.cos((i * Math.PI) / 3), k * r * Math.sin((i * Math.PI) / 3)] as const);

const TONES = {
  top: [["#F7F7F7", "#E2E2E2"], ["#FFB24D", "#FF9A1F"]],
  front: [["#DADADA", "#8E8E8E"], ["#FF8A00", "#D24E00"]],
  right: [["#B4B4B4", "#6E6E6E"], ["#E06800", "#A33A00"]],
  left: [["#C6C6C6", "#7C7C7C"], ["#F07800", "#BA4600"]],
} as const;
const mixTone = (face: keyof typeof TONES, i: 0 | 1, lit: number) => interpolateColors(lit, [0, 1], [TONES[face][0][i], TONES[face][1][i]]);

export const pillarTopY = (h: number) => -h; // centro de la cara superior relativo a la base

export const HexPillar: React.FC<{
  x: number;
  ground: number; // y del centro de la base
  r: number;
  h: number;
  lit?: number; // 0 blanco → 1 naranja
  dim?: number; // 0 normal → 1 apagado (sólido, nunca con opacidad: en chroma mancha)
  num?: string;
  foot?: number; // escala de aparición de la huella en el piso (0..1)
  id: string;
  numY?: number;
}> = ({ x, ground, r, h, lit = 0, dim = 0, num, foot = 1, id, numY }) => {
  const v = hex(r);
  const d = K * r * S60;
  const pad = 6;
  const wSvg = 2 * r + pad * 2;
  const hSvg = h + 2 * d + pad * 2;
  const top = (p: readonly [number, number]) => `${p[0]},${p[1]}`;
  const bot = (p: readonly [number, number]) => `${p[0]},${p[1] + h}`;
  const face = (a: number, b: number) => `${top(v[a])} ${top(v[b])} ${bot(v[b])} ${bot(v[a])}`;
  const g = (name: keyof typeof TONES) => (
    <linearGradient id={`${id}-${name}`} gradientUnits="userSpaceOnUse" x1="0" y1={-d} x2="0" y2={h + d}>
      <stop offset="0" stopColor={mixTone(name, 0, lit)} />
      <stop offset="1" stopColor={mixTone(name, 1, lit)} />
    </linearGradient>
  );
  const numColor = interpolateColors(lit, [0, 1], [ORANGE_DEEP, WHITE]);
  return (
    <svg
      width={wSvg}
      height={hSvg}
      viewBox={`${-r - pad} ${-d - pad} ${wSvg} ${hSvg}`}
      style={{
        position: "absolute",
        left: x - r - pad,
        top: ground - h - d - pad,
        overflow: "visible",
        filter: dim > 0 ? `brightness(${1 - 0.5 * dim}) saturate(${1 - 0.4 * dim})` : undefined,
        transform: `scale(${foot})`,
        transformOrigin: `${r + pad}px ${h + d + pad}px`,
      }}
    >
      <defs>
        {g("top")}
        {g("front")}
        {g("right")}
        {g("left")}
      </defs>
      <polygon points={face(0, 1)} fill={`url(#${id}-right)`} />
      <polygon points={face(2, 3)} fill={`url(#${id}-left)`} />
      <polygon points={face(1, 2)} fill={`url(#${id}-front)`} />
      <polygon points={v.map(top).join(" ")} fill={`url(#${id}-top)`} stroke={interpolateColors(lit, [0, 1], ["#FFFFFF", "#FFC680"])} strokeWidth={2} strokeLinejoin="round" />
      {num && h > 90 && (
        <text
          x={0}
          y={numY ?? d + 62}
          textAnchor="middle"
          fontFamily={fontFamily}
          fontWeight={W.medium}
          fontSize={r * 0.62}
          fill={numColor}
          opacity={Math.min(1, (h - 90) / 60)}
        >
          {num}
        </text>
      )}
    </svg>
  );
};

// Losa con la misma perspectiva (piso / techo). (x, y) = centro de la cara superior.
export const Slab: React.FC<{ x: number; y: number; A: number; D: number; t: number; tone?: "light" | "dark"; id: string; scale?: number }> = ({
  x,
  y,
  A,
  D,
  t,
  tone = "light",
  id,
  scale = 1,
}) => {
  const c = D / (2 * K * S60);
  const P = [
    [A, 0],
    [A - c, D],
    [-A + c, D],
    [-A, 0],
    [-A + c, -D],
    [A - c, -D],
  ] as const;
  const col =
    tone === "light"
      ? { top: ["#F4F4F4", "#DCDCDC"], front: ["#CFCFCF", "#9A9A9A"], side: ["#AFAFAF", "#808080"] }
      : { top: ["#8A8A8A", "#6E6E6E"], front: ["#5E5E5E", "#454545"], side: ["#4E4E4E", "#3A3A3A"] };
  const pt = (p: readonly [number, number], dy = 0) => `${p[0]},${p[1] + dy}`;
  const f = (a: number, b: number) => `${pt(P[a])} ${pt(P[b])} ${pt(P[b], t)} ${pt(P[a], t)}`;
  return (
    <svg
      width={2 * A + 20}
      height={2 * D + t + 20}
      viewBox={`${-A - 10} ${-D - 10} ${2 * A + 20} ${2 * D + t + 20}`}
      style={{ position: "absolute", left: x - A - 10, top: y - D - 10, overflow: "visible", transform: `scale(${scale})`, transformOrigin: `${A + 10}px ${D + 10}px` }}
    >
      <defs>
        {(["top", "front", "side"] as const).map((n) => (
          <linearGradient key={n} id={`${id}-${n}`} gradientUnits="userSpaceOnUse" x1="0" y1={-D} x2="0" y2={D + t}>
            <stop offset="0" stopColor={col[n][0]} />
            <stop offset="1" stopColor={col[n][1]} />
          </linearGradient>
        ))}
      </defs>
      <polygon points={f(0, 1)} fill={`url(#${id}-side)`} />
      <polygon points={f(2, 3)} fill={`url(#${id}-side)`} />
      <polygon points={f(1, 2)} fill={`url(#${id}-front)`} />
      <polygon points={P.map((p) => pt(p)).join(" ")} fill={`url(#${id}-top)`} stroke={tone === "light" ? "#FFFFFF" : "#9A9A9A"} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
};

// ---------- Íconos de los pilares (color libre: naranja sobre fondo, blanco sobre el pilar encendido) ----------
export const DiamondIcon: React.FC<{ size: number; color?: string }> = ({ size, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M26 16 H74 L94 38 L50 90 L6 38 Z" fill={color} />
    <path d="M6 38 H94 M26 16 L38 38 L50 16 L62 38 L74 16 M38 38 L50 90 L62 38" fill="none" stroke={color === WHITE ? ORANGE_DEEP : DARK} strokeWidth={3} strokeLinejoin="round" opacity={color === WHITE ? 0.5 : 0.35} />
  </svg>
);

export const CalendarOffer: React.FC<{ size: number; color?: string; badge?: number }> = ({ size, color = ORANGE, badge = 1 }) => {
  const ink = color === WHITE ? ORANGE_DEEP : DARK;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <rect x={8} y={16} width={74} height={70} rx={10} fill={color} />
      <rect x={8} y={16} width={74} height={18} rx={8} fill={ink} opacity={0.25} />
      <path d="M26 8 V24 M64 8 V24" {...lp(color, 7)} />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={18 + (i % 3) * 20} y={42 + Math.floor(i / 3) * 13} width={12} height={8} rx={2} fill={ink} opacity={0.3} />
      ))}
      <g transform={`translate(78 74) scale(${badge})`}>
        <circle r={20} fill={color === WHITE ? ORANGE_DEEP : WHITE} />
        <path d="M-8 9 L8 -9" {...lp(color === WHITE ? WHITE : ORANGE_DEEP, 4)} />
        <circle cx={-7} cy={-7} r={3.5} fill={color === WHITE ? WHITE : ORANGE_DEEP} />
        <circle cx={7} cy={7} r={3.5} fill={color === WHITE ? WHITE : ORANGE_DEEP} />
      </g>
    </svg>
  );
};

export const ChatIcon: React.FC<{ size: number; color?: string; dots?: number }> = ({ size, color = ORANGE, dots = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M14 14 H86 Q94 14 94 22 V62 Q94 70 86 70 H42 L22 88 V70 H14 Q6 70 6 62 V22 Q6 14 14 14 Z" fill={color} />
    {[30, 50, 70].map((x, i) => (
      <circle key={x} cx={x} cy={42 - Math.max(0, Math.sin(dots * Math.PI * 2 - i * 0.9)) * 6} r={6} fill={color === WHITE ? ORANGE_DEEP : DARK} opacity={color === WHITE ? 0.8 : 0.4} />
    ))}
  </svg>
);

export const TargetIcon: React.FC<{ size: number; color?: string; arrow?: number }> = ({ size, color = ORANGE, arrow = 0 }) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ overflow: "visible" }}>
    <circle r={50} {...lp(color, 8)} />
    <circle r={31} {...lp(color, 8)} />
    <circle r={13} fill={color} />
    {arrow > 0 && (
      <g transform={`translate(${80 * (1 - arrow)} ${-80 * (1 - arrow)})`}>
        <path d="M2 -2 L58 -58" {...lp(WHITE, 7)} />
        <path d="M58 -58 L58 -40 M58 -58 L40 -58 M50 -50 L50 -32 M50 -50 L32 -50" {...lp(WHITE, 5)} />
        <path d="M0 0 L14 -4 L4 -14 Z" fill={WHITE} />
      </g>
    )}
  </svg>
);

// Caja de producto (gris o naranja)
export const BoxIcon: React.FC<{ size: number; lit?: number }> = ({ size, lit = 0 }) => {
  const a = interpolateColors(lit, [0, 1], ["#E4E4E4", ORANGE]);
  const b = interpolateColors(lit, [0, 1], ["#9A9A9A", ORANGE_DEEP]);
  const c = interpolateColors(lit, [0, 1], ["#C4C4C4", "#FF7A10"]);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <path d="M50 12 L88 30 L50 48 L12 30 Z" fill={a} />
      <path d="M12 30 L50 48 L50 92 L12 74 Z" fill={b} />
      <path d="M88 30 L50 48 L50 92 L88 74 Z" fill={c} />
      <path d="M31 21 L69 39 L69 52" {...lp(DARK, 4)} opacity={0.3} />
    </svg>
  );
};

export const Envelope: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={8} y={22} width={84} height={58} rx={8} fill={WHITE} />
    <path d="M12 28 L50 56 L88 28" fill="none" stroke={ORANGE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

// Íconos médicos chicos (gris claro): corazón, ojo, diente, pastilla, gota, oreja
export const MedIcon: React.FC<{ size: number; kind: number; color?: string }> = ({ size, kind, color = "#D8D8D8" }) => {
  const k = kind % 6;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      {k === 0 && <path d="M50 86 C20 64 8 46 14 30 C20 14 42 12 50 30 C58 12 80 14 86 30 C92 46 80 64 50 86 Z" fill={color} />}
      {k === 1 && (
        <>
          <path d="M6 50 Q50 6 94 50 Q50 94 6 50 Z" fill={color} />
          <circle cx={50} cy={50} r={16} fill="#555" />
        </>
      )}
      {k === 2 && <path d="M24 14 Q50 4 76 14 Q90 24 82 46 L72 88 Q66 94 62 86 L54 60 Q50 54 46 60 L38 86 Q34 94 28 88 L18 46 Q10 24 24 14 Z" fill={color} />}
      {k === 3 && (
        <g transform="rotate(-40 50 50)">
          <rect x={14} y={34} width={72} height={32} rx={16} fill={color} />
          <rect x={50} y={34} width={36} height={32} rx={0} fill="#8A8A8A" />
          <rect x={70} y={34} width={16} height={32} rx={16} fill="#8A8A8A" />
        </g>
      )}
      {k === 4 && <path d="M50 8 C66 34 80 50 80 64 A30 30 0 0 1 20 64 C20 50 34 34 50 8 Z" fill={color} />}
      {k === 5 && (
        <>
          <path d="M30 40 A26 26 0 1 1 74 58 Q64 66 62 78 Q60 92 46 92 Q34 92 32 82" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" />
          <path d="M42 44 A10 10 0 1 1 58 52" fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

// Hueso (especialista de rodilla / traumatología)
export const Bone: React.FC<{ size: number; color?: string }> = ({ size, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <g transform="rotate(-35 50 50)">
      <rect x={22} y={42} width={56} height={16} fill={color} />
      <circle cx={20} cy={40} r={12} fill={color} />
      <circle cx={20} cy={60} r={12} fill={color} />
      <circle cx={80} cy={40} r={12} fill={color} />
      <circle cx={80} cy={60} r={12} fill={color} />
    </g>
  </svg>
);

// Accesorios de médico en coordenadas de cabeza (cabeza = círculo (100,52) r46)
export const DoctorAcc: React.FC = () => (
  <g>
    {/* espejo frontal calzado en la frente */}
    <path d="M56 30 Q100 6 144 30" fill="none" stroke={ORANGE_DEEP} strokeWidth={8} strokeLinecap="round" />
    <circle cx={100} cy={22} r={15} fill={ORANGE} />
    <circle cx={100} cy={22} r={6} fill={WHITE} opacity={0.7} />
    {/* estetoscopio colgado del cuello */}
    <path d="M74 104 Q70 150 100 156 Q130 150 126 104" fill="none" stroke={ORANGE} strokeWidth={7} strokeLinecap="round" />
    <path d="M126 130 Q146 140 140 166" fill="none" stroke={ORANGE} strokeWidth={6} strokeLinecap="round" />
    <circle cx={140} cy={172} r={10} fill={ORANGE} />
  </g>
);

// Frasco de vidrio (contorno blanco, tapa naranja). (0,0) = centro de la boca.
export const JarShape: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w + 40} height={h + 40} viewBox={`${-w / 2 - 20} -20 ${w + 40} ${h + 40}`} style={{ position: "absolute", left: -w / 2 - 20, top: -20, overflow: "visible" }}>
    <path
      d={`M${-w * 0.36} 0 V${h * 0.08} Q${-w / 2} ${h * 0.14} ${-w / 2} ${h * 0.26} V${h - 26} Q${-w / 2} ${h} ${-w / 2 + 26} ${h} H${w / 2 - 26} Q${w / 2} ${h} ${w / 2} ${h - 26} V${h * 0.26} Q${w / 2} ${h * 0.14} ${w * 0.36} ${h * 0.08} V0`}
      fill="none"
      stroke={WHITE}
      strokeWidth={7}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <path d={`M${w / 2 - 26} ${h * 0.32} V${h * 0.7}`} stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
  </svg>
);
export const Cookie: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <circle cx={50} cy={50} r={44} fill={ORANGE} />
    <circle cx={50} cy={50} r={44} fill="none" stroke={ORANGE_DEEP} strokeWidth={5} />
    {[
      [34, 32],
      [62, 28],
      [46, 54],
      [70, 58],
      [30, 66],
      [56, 76],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={5.5} fill={DARK} opacity={0.55} />
    ))}
  </svg>
);

// Íconos de la oferta
export const PercentTag: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M10 14 H56 L90 50 L56 86 H10 Z" fill={ORANGE} />
    <path d="M30 64 L56 36" {...lp(WHITE, 6)} />
    <circle cx={32} cy={38} r={6} fill={WHITE} />
    <circle cx={54} cy={62} r={6} fill={WHITE} />
  </svg>
);
export const Gift: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={14} y={42} width={72} height={48} rx={6} fill={ORANGE} />
    <rect x={8} y={28} width={84} height={18} rx={5} fill={ORANGE_DEEP} />
    <rect x={44} y={28} width={12} height={62} fill={WHITE} />
    <path d="M50 28 C36 8 18 16 28 26 C34 30 44 28 50 28 C56 28 66 30 72 26 C82 16 64 8 50 28 Z" fill={WHITE} />
  </svg>
);
export const Truck: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={4} y={24} width={56} height={46} rx={5} fill={ORANGE} />
    <path d="M62 38 H80 L94 54 V70 H62 Z" fill={ORANGE_DEEP} />
    <path d="M68 44 H78 L86 54 H68 Z" fill={WHITE} opacity={0.8} />
    <circle cx={24} cy={76} r={10} fill={WHITE} />
    <circle cx={76} cy={76} r={10} fill={WHITE} />
  </svg>
);
export const PlusCircle: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <circle cx={50} cy={50} r={40} fill={ORANGE} />
    <path d="M50 30 V70 M30 50 H70" {...lp(WHITE, 9)} />
  </svg>
);

// Íconos de gatillos (blancos, van dentro del hexágono naranja)
export const StockGauge: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M50 8 L84 24 L50 40 L16 24 Z" fill={WHITE} />
    <path d="M16 24 L50 40 L50 60 L16 44 Z" fill="#E0E0E0" />
    <path d="M84 24 L50 40 L50 60 L84 44 Z" fill="#F2F2F2" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={14 + i * 15} y={72} width={12} height={20} rx={3} fill={i === 0 ? WHITE : "none"} stroke={WHITE} strokeWidth={3} />
    ))}
  </svg>
);
export const ClockIcon: React.FC<{ size: number; color?: string; min?: number; hour?: number; sec?: number }> = ({ size, color = WHITE, min = 0, hour = 0, sec }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <circle r={42} fill="none" stroke={color} strokeWidth={7} />
    {Array.from({ length: 12 }).map((_, i) => (
      <path key={i} d="M0 -34 V-29" stroke={color} strokeWidth={i % 3 === 0 ? 5 : 3} strokeLinecap="round" transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 0 V-20" stroke={color} strokeWidth={7} strokeLinecap="round" transform={`rotate(${hour * 30 + min * 0.5})`} />
    <path d="M0 0 V-30" stroke={color} strokeWidth={5} strokeLinecap="round" transform={`rotate(${min * 6})`} />
    {sec !== undefined && <path d="M0 6 V-32" stroke={ORANGE} strokeWidth={2.5} strokeLinecap="round" transform={`rotate(${sec * 6})`} />}
    <circle r={5} fill={color} />
  </svg>
);
export const CrowdIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    {[
      [22, 0.78],
      [78, 0.78],
      [50, 1],
    ].map(([x, s], i) => (
      <g key={i} transform={`translate(${x} ${i === 2 ? 52 : 58}) scale(${s})`}>
        <circle cx={0} cy={-22} r={12} fill={WHITE} />
        <path d="M-20 22 Q-20 -6 0 -6 Q20 -6 20 22 Z" fill={WHITE} />
      </g>
    ))}
    {[-24, 0, 24].map((dx, i) => (
      <path key={i} transform={`translate(${50 + dx} 14) scale(0.17)`} d="M0 -44 L12 -14 L44 -12 L19 8 L28 40 L0 22 L-28 40 L-19 8 L-44 -12 L-12 -14 Z" fill={WHITE} />
    ))}
  </svg>
);

// Hexágono plano (insignia), punta arriba. p = trazo dibujado, fill = relleno naranja.
export const HexBadge: React.FC<{ R: number; p?: number; fill?: number; dim?: number }> = ({ R, p = 1, fill = 0, dim = 0 }) => {
  const pts = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return `${R * Math.cos(a)},${R * Math.sin(a)}`;
  });
  return (
    <svg
      width={R * 2 + 20}
      height={R * 2 + 20}
      viewBox={`${-R - 10} ${-R - 10} ${R * 2 + 20} ${R * 2 + 20}`}
      style={{ overflow: "visible", filter: dim > 0 ? `brightness(${1 - 0.5 * dim}) saturate(${1 - 0.4 * dim})` : undefined }}
    >
      <defs>
        <linearGradient id={`hb-${R}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9A1F" />
          <stop offset="1" stopColor="#D24E00" />
        </linearGradient>
      </defs>
      {fill > 0 && <polygon points={pts.join(" ")} fill={`url(#hb-${R})`} transform={`scale(${fill})`} />}
      <polygon points={pts.join(" ")} fill="none" stroke={ORANGE} strokeWidth={8} strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1`} />
    </svg>
  );
};

// Navegador / página web
export const BrowserIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={6} y={14} width={88} height={72} rx={9} fill="none" stroke={WHITE} strokeWidth={6} />
    <path d="M6 32 H94" stroke={WHITE} strokeWidth={6} />
    {[17, 27, 37].map((x) => (
      <circle key={x} cx={x} cy={23} r={3.5} fill={ORANGE} />
    ))}
    <rect x={16} y={42} width={30} height={34} rx={5} fill={ORANGE} />
    <rect x={54} y={44} width={30} height={7} rx={3.5} fill={WHITE} />
    <rect x={54} y={57} width={22} height={7} rx={3.5} fill={WHITE} />
    <rect x={54} y={69} width={26} height={7} rx={3.5} fill={ORANGE} />
  </svg>
);
// Redes sociales: celular con corazón y globo de like
export const SocialIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={24} y={6} width={52} height={88} rx={10} fill="none" stroke={WHITE} strokeWidth={6} />
    <path d="M42 14 H58" stroke={WHITE} strokeWidth={5} strokeLinecap="round" />
    <path d="M50 66 C34 56 30 46 33 40 C36 33 46 32 50 40 C54 32 64 33 67 40 C70 46 66 56 50 66 Z" fill={ORANGE} />
    <g transform="translate(78 24)">
      <circle r={16} fill={ORANGE} />
      <path d="M-7 1 L-2 6 L8 -5" {...lp(WHITE, 4)} />
    </g>
  </svg>
);
// Toalla doblada (cartel del hotel)
export const Towel: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M14 30 H86 V58 H14 Z" fill={WHITE} />
    <path d="M14 58 H86 L80 76 H20 Z" fill="#D0D0D0" />
    <path d="M14 30 Q8 44 14 58" fill="#B8B8B8" />
    <path d="M14 40 H86" stroke={ORANGE} strokeWidth={5} />
  </svg>
);
