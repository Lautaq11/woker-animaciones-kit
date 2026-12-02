import React from "react";
import { Img, staticFile } from "remotion";
import { ORANGE, ORANGE_DEEP, RED, WHITE, W, fontFamily } from "../kit/style";
import { lp } from "../kit/icons";
import { StoreIcon } from "../kit/icons2";
import type { Cue } from "../kit/sfx";
import { TxStage } from "../kit/tx";
import type { TxProps } from "../kit/types";
import { grad } from "../kit/fx";

// EJEMPLO COMPLETO — video YT 2378 (Woker, "vender por fuera de Mercado Libre"). Chroma #00FF00, sin glow, voz = v2378.m4a (corte con intro y b-roll), con handle.
// Los helpers (useFx con focus/head/no/yes/shake/bump, Pill, Num, Dash, Gone, Up, Down, Meter, WebConv…) se reusan del 2275.
export { Dash, Down, Gone, Magnifier, Meter, Num, PhoneIcon, Pill, Sparkle, Burst, TaskCard, Chip, Up, WebConv, grad, tx, T, useFx, GREYF } from "../kit/fx";
export const AUDIO = "v2378.m4a";
export const Stage: React.FC<{ start: number; p: TxProps; cues: Cue[]; children: React.ReactNode }> = ({ start, p, cues, children }) => (
  <TxStage start={start} audio={AUDIO} voice={p.voice ?? true} picture={p.picture ?? true} sfx={p.sfx === false ? undefined : cues}>
    {children}
  </TxStage>
);

// Mercado Libre = tienda con el logo encima (regla del usuario)
export const ML: React.FC<{ size: number; logo?: number }> = ({ size, logo = 1 }) => <StoreIcon size={size} ml={logo} />;
export const MLLogo: React.FC<{ size: number }> = ({ size }) => <Img src={staticFile("ml_logo.png")} style={{ width: size, height: size, display: "block" }} />;

// barra vertical que crece desde la base (cx = centro, base = y del piso, h = alto actual)
export const VBar: React.FC<{ cx: number; base: number; h: number; w?: number; fill?: string; dashed?: boolean; r?: number }> = ({ cx, base, h, w = 200, fill = grad, dashed, r = 16 }) =>
  h > 0.5 ? (
    <div
      style={{
        position: "absolute",
        left: cx - w / 2,
        top: base - h,
        width: w,
        height: h,
        borderRadius: `${r}px ${r}px 4px 4px`,
        background: dashed ? undefined : fill,
        border: dashed ? `5px dashed ${WHITE}` : undefined,
        boxSizing: "border-box",
      }}
    />
  ) : null;
export const Floor: React.FC<{ x0: number; x1: number; y: number; p: number }> = ({ x0, x1, y, p }) => (
  <div style={{ position: "absolute", left: x0, top: y, width: (x1 - x0) * p, height: 6, borderRadius: 3, background: WHITE }} />
);
// rótulo numérico (es parte de la gráfica: va en las dos versiones)
export const Tag: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 44, color = WHITE }) => (
  <div style={{ fontFamily, fontWeight: W.semibold, fontSize: size, color, whiteSpace: "nowrap", lineHeight: 1 }}>{children}</div>
);

// ---------- íconos propios del 2378 ----------
export const WalkingPad: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 120 60" style={{ overflow: "visible" }}>
    <rect x={4} y={22} width={112} height={24} rx={12} fill="#2A2A2A" stroke={WHITE} strokeWidth={4} />
    <rect x={14} y={28} width={92} height={12} rx={6} fill={ORANGE} />
    {[26, 46, 66, 86].map((x) => (
      <path key={x} d={`M${x} 30 V38`} {...lp(ORANGE_DEEP, 3)} />
    ))}
    <rect x={98} y={26} width={10} height={6} rx={2} fill={WHITE} />
  </svg>
);
export const Charger: React.FC<{ size: number; broken?: number }> = ({ size, broken = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={28} y={34} width={44} height={40} rx={8} fill={WHITE} />
    <path d="M40 34 V18 M60 34 V18" {...lp(WHITE, 7)} />
    <path d="M50 74 Q50 92 70 92" {...lp(WHITE, 6)} transform={`rotate(${broken * 18} 50 74)`} />
    <path d="M46 44 L40 56 H52 L46 66" {...lp(ORANGE, 5)} />
    {broken > 0 && <path d="M30 60 L44 52 L38 46 L56 40" {...lp(RED, 4)} strokeDasharray={`${60 * broken} 99`} />}
  </svg>
);
export const PhoneCase: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size * 0.6} height={size} viewBox="0 0 60 100" style={{ overflow: "visible" }}>
    <rect x={4} y={4} width={52} height={92} rx={13} fill={ORANGE} />
    <rect x={12} y={12} width={18} height={18} rx={6} fill="#2A2A2A" />
    <circle cx={21} cy={21} r={5} fill={WHITE} />
  </svg>
);
export const Shirt: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M34 12 L16 22 L6 44 L22 50 L26 42 V90 H74 V42 L78 50 L94 44 L84 22 L66 12 Q50 26 34 12 Z" fill={WHITE} />
    <path d="M34 12 Q50 26 66 12" {...lp(ORANGE, 5)} />
  </svg>
);
export const LedBulb: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M50 8 C28 8 18 26 22 42 C26 56 36 60 36 72 H64 C64 60 74 56 78 42 C82 26 72 8 50 8 Z" fill={ORANGE} />
    <rect x={36} y={76} width={28} height={8} rx={3} fill={WHITE} />
    <rect x={40} y={87} width={20} height={7} rx={3} fill={WHITE} />
    <path d="M42 50 L50 38 L58 50" {...lp(WHITE, 4)} />
  </svg>
);
// tarjeta (Mercado Pago / cuotas)
export const CardIcon: React.FC<{ size: number; label?: string }> = ({ size, label }) => (
  <div style={{ position: "relative", width: size, height: size * 0.64 }}>
    <svg width={size} height={size * 0.64} viewBox="0 0 100 64" style={{ display: "block" }}>
      <rect x={2} y={2} width={96} height={60} rx={9} fill={ORANGE} />
      <rect x={2} y={14} width={96} height={11} fill={ORANGE_DEEP} />
      <rect x={12} y={36} width={16} height={12} rx={3} fill={WHITE} />
      <rect x={36} y={42} width={40} height={6} rx={3} fill={WHITE} />
    </svg>
    {label && (
      <div style={{ position: "absolute", right: size * 0.08, top: size * 0.36, fontFamily, fontWeight: W.semibold, fontSize: size * 0.17, color: WHITE }}>{label}</div>
    )}
  </div>
);
export const Shield: React.FC<{ size: number; color?: string }> = ({ size, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M50 6 L86 18 V46 C86 70 70 86 50 94 C30 86 14 70 14 46 V18 Z" fill={color} />
    <path d="M34 50 L46 62 L68 38" {...lp(WHITE, 8)} />
  </svg>
);
export const Stars: React.FC<{ size: number; n?: number; lit?: number }> = ({ size, n = 5, lit = 5 }) => (
  <svg width={size} height={size * 0.24} viewBox={`0 0 ${n * 24} 24`} style={{ overflow: "visible" }}>
    {Array.from({ length: n }, (_, i) => (
      <path
        key={i}
        transform={`translate(${i * 24 + 12} 12)`}
        d="M0 -11 L3.2 -3.6 L11 -3.4 L5 1.8 L7 10 L0 5.4 L-7 10 L-5 1.8 L-11 -3.4 L-3.2 -3.6 Z"
        fill={i < lit ? ORANGE : "#6A6A6A"}
      />
    ))}
  </svg>
);
// píxel: cuadradito con un ojo (registra a cada visita)
export const Pixel: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={8} y={8} width={84} height={84} rx={18} fill={ORANGE} />
    <path d="M18 50 Q50 18 82 50 Q50 82 18 50 Z" fill={WHITE} />
    <circle cx={50} cy={50} r={13} fill="#2A2A2A" />
  </svg>
);
export const PauseIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={44} fill="#2A2A2A" stroke={WHITE} strokeWidth={6} />
    <rect x={34} y={30} width={11} height={40} rx={4} fill={ORANGE} />
    <rect x={55} y={30} width={11} height={40} rx={4} fill={ORANGE} />
  </svg>
);
export const Tree: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M50 8 L74 42 H62 L82 70 H18 L38 42 H26 Z" fill={WHITE} />
    <rect x={44} y={70} width={12} height={18} rx={3} fill={ORANGE_DEEP} />
    <circle cx={50} cy={8} r={7} fill={ORANGE} />
    <circle cx={42} cy={52} r={4} fill={ORANGE} />
    <circle cx={60} cy={60} r={4} fill={ORANGE} />
  </svg>
);
// rayo de dolor
export const Pain: React.FC<{ size: number; color?: string }> = ({ size, color = RED }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <path d="M-6 -44 L-22 4 H-2 L-12 44 L22 -8 H2 L14 -44 Z" fill={color} />
  </svg>
);
export const Heart: React.FC<{ size: number; color?: string }> = ({ size, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 86 C20 64 8 46 14 30 C20 14 42 12 50 30 C58 12 80 14 86 30 C92 46 80 64 50 86 Z" fill={color} />
  </svg>
);
// casa (negocio) con techo; `lit` en naranja
export const Casa: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 100 90" style={{ overflow: "visible" }}>
    <path d="M4 40 L50 4 L96 40 Z" fill={ORANGE_DEEP} />
    <rect x={14} y={38} width={72} height={50} fill={ORANGE} />
    <rect x={42} y={58} width={16} height={30} rx={2} fill="#2A0C00" opacity={0.35} />
    <rect x={22} y={48} width={13} height={13} rx={2} fill={WHITE} opacity={0.8} />
    <rect x={65} y={48} width={13} height={13} rx={2} fill={WHITE} opacity={0.8} />
  </svg>
);
// cerca de terreno (ancho w)
export const Fence: React.FC<{ w: number; color?: string }> = ({ w, color = WHITE }) => (
  <svg width={w} height={60} viewBox={`0 0 ${w} 60`} style={{ overflow: "visible", display: "block" }}>
    <path d={`M4 56 H${w - 4}`} {...lp(color, 6)} />
    {Array.from({ length: Math.floor((w - 8) / 44) + 1 }, (_, i) => (
      <path key={i} d={`M${6 + i * 44} 56 V14`} {...lp(color, 6)} />
    ))}
    <path d={`M4 30 H${w - 4}`} {...lp(color, 5)} />
  </svg>
);
// globo de "?" chico
export const Q: React.FC<{ size: number; color?: string }> = ({ size, color = WHITE }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: color === WHITE ? "#2A2A2A" : color, border: `4px solid ${WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontWeight: W.semibold, fontSize: size * 0.58, color: WHITE, lineHeight: 1 }}>?</div>
);
// grilla de personitas chicas (multitud), cada una con su color/estado
export const crowdPos = (n: number, cols: number, cx: number, cy: number, dx = 70, dy = 92) =>
  Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / cols), c = i % cols;
    const rows = Math.ceil(n / cols);
    const off = r % 2 ? dx / 2 : 0;
    return [cx + (c - (cols - 1) / 2) * dx + off - dx / 4, cy + (r - (rows - 1) / 2) * dy] as [number, number];
  });
export const RED_ = RED;
