import React from "react";
import { interpolate } from "remotion";
import { ORANGE, ORANGE_DEEP, RED, WHITE, W, clamp, easeInOut, fontFamily } from "./style";
import { lp } from "./icons";
import { useAnim } from "./anim";
import type { Cue } from "./sfx";
import { TxStage } from "./tx";
import type { TxProps } from "./types";

// Helpers compartidos de las animaciones chroma (foco al centro, cabezas vivas, pills, números, líneas…).
export const grad = `linear-gradient(180deg, #FF9A1F, ${ORANGE_DEEP})`;
export const DARK2 = "#4A1A00";
export const GREYF = (g: number) => `grayscale(${g}) brightness(${1 - 0.45 * g})`; // apagado sólido (nunca opacidad, por el chroma)
// Escenario de un video: makeStage("v2378.m4a") devuelve el <Stage> que usan todos sus clips.
export const makeStage = (audio: string) => {
  const Stage: React.FC<{ start: number; p: TxProps; cues: Cue[]; children: React.ReactNode }> = ({ start, p, cues, children }) => (
    <TxStage start={start} audio={audio} voice={p.voice ?? true} picture={p.picture ?? true} sfx={p.sfx === false ? undefined : cues}>
      {children}
    </TxStage>
  );
  return Stage;
};
export const tx = (p: TxProps) => p.text !== false;
export const T = (p: TxProps, c: Cue[]) => (tx(p) ? c : []);

export const Pill: React.FC<{ label: React.ReactNode; tone?: "orange" | "white" | "red" | "dark"; size?: number }> = ({ label, tone = "orange", size = 40 }) => (
  <div
    style={{
      padding: `${size * 0.25}px ${size * 0.55}px`,
      borderRadius: size,
      background: tone === "orange" ? grad : tone === "red" ? RED : tone === "dark" ? "#1A1A1A" : WHITE,
      border: tone === "dark" ? `4px solid ${WHITE}` : undefined,
      fontFamily,
      fontWeight: W.semibold,
      fontSize: size,
      color: tone === "white" ? ORANGE_DEEP : WHITE,
      whiteSpace: "nowrap",
      lineHeight: 1.1,
    }}
  >
    {label}
  </div>
);
export const Num: React.FC<{ v: number; p: number; pre?: string; suf?: string; dec?: number; size?: number; color?: string }> = ({ v, p, pre = "", suf = "", dec = 0, size = 48, color = WHITE }) => {
  const x = v * (0.75 + 0.25 * p);
  const s = x.toFixed(dec).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return <div style={{ fontFamily, fontWeight: W.semibold, fontSize: size, color, whiteSpace: "nowrap", lineHeight: 1 }}>{pre}{s}{suf}</div>;
};
// línea punteada que se dibuja de A a B (deja aire en los extremos, no pisa los objetos)
export const Dash: React.FC<{ a: [number, number]; b: [number, number]; p: number; gap?: number; color?: string; off?: number; w?: number }> = ({ a, b, p, gap = 90, color = WHITE, off = 0, w = 5 }) => {
  if (p <= 0) return null;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  const ux = dx / L, uy = dy / L;
  const s = [a[0] + ux * gap, a[1] + uy * gap];
  const e = [b[0] - ux * gap, b[1] - uy * gap];
  const m = [s[0] + (e[0] - s[0]) * p, s[1] + (e[1] - s[1]) * p];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M${s[0]} ${s[1]} L${m[0]} ${m[1]}`} {...lp(color, w)} strokeDasharray="14 14" strokeDashoffset={-off} />
    </svg>
  );
};
export const Gone: React.FC<{ g: number; children: React.ReactNode }> = ({ g, children }) => <div style={{ filter: g > 0 ? GREYF(g) : undefined }}>{children}</div>;
export const Up: React.FC<{ size: number; color?: string }> = ({ size, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <path d="M0 36 V-30" {...lp(color, 12)} />
    <path d="M-24 -8 L0 -34 L24 -8" {...lp(color, 12)} />
  </svg>
);
export const Down: React.FC<{ size: number; color?: string }> = ({ size, color = RED }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <path d="M0 -36 V30" {...lp(color, 12)} />
    <path d="M-24 8 L0 34 L24 8" {...lp(color, 12)} />
  </svg>
);

// foco al centro, viaje suave a su lugar, cabezas que reaccionan (mismas reglas que el 2375)
export const useFx = () => {
  const a = useAnim();
  const { at, t, mix } = a;
  const ease = (x0: number, x1: number) => interpolate(t, [x0, x1], [0, 1], { ...clamp, easing: easeInOut });
  const focus = (t0: number, go: number, to: [number, number], s1 = 1, s0 = 1.4, from: [number, number] = [960, 540], dur = 0.85, damp = 12) => {
    const m = ease(go, go + dur);
    return { x: mix(from[0], to[0], m), y: mix(from[1], to[1], m), scale: at(t0, damp) * mix(s0, s1, m) };
  };
  const head = (keys: [number, number, number?, number?][], extra?: { look?: number; nod?: number; tilt?: number }) => {
    let look = keys[0]?.[1] ?? 0, nod = keys[0]?.[2] ?? 0, tilt = keys[0]?.[3] ?? 0;
    for (const k of keys.slice(1)) {
      const e = ease(k[0], k[0] + 0.4);
      look += (k[1] - look) * e;
      nod += ((k[2] ?? 0) - nod) * e;
      tilt += ((k[3] ?? 0) - tilt) * e;
    }
    return { look: look + (extra?.look ?? 0), nod: nod + (extra?.nod ?? 0), tilt: tilt + (extra?.tilt ?? 0) };
  };
  const no = (t0: number, d = 0.9, amp = 0.55) => (t > t0 && t < t0 + d ? Math.sin((t - t0) * 20) * amp * (1 - (t - t0) / d) : 0);
  const yes = (t0: number, d = 0.8, amp = 28) => (t > t0 && t < t0 + d ? Math.abs(Math.sin((t - t0) * 11)) * amp * (1 - (t - t0) / d) : 0);
  const shake = (t0: number, d = 0.6, amp = 8) => (t > t0 && t < t0 + d ? Math.sin((t - t0) * 50) * amp * (1 - (t - t0) / d) : 0);
  const bump = (t0: number, amt = 0.12, d = 0.45) => 1 + amt * Math.sin(Math.PI * interpolate(t, [t0, t0 + d], [0, 1], clamp));
  return { ...a, ease, focus, head, no, yes, shake, bump };
};

// ---------- accesorios (coordenadas de cabeza: círculo (100,52) r46) ----------
// pelo largo (Lily): casquete que sigue la curva de la cabeza + mechones que caen hasta los hombros
export const LongHair: React.FC = () => (
  <path
    d="M50 60 C48 18 76 2 100 2 C124 2 152 18 150 60 L154 118 Q146 126 136 120 L134 66 C130 40 116 30 100 30 C84 30 70 40 66 66 L64 120 Q54 126 46 118 Z"
    fill={ORANGE}
  />
);
export const ConicalHat: React.FC = () => <path d="M30 34 L100 -14 L170 34 Q100 46 30 34 Z" fill={ORANGE} />;
export const Glasses: React.FC = () => (
  <g>
    <circle cx={82} cy={56} r={11} fill="none" stroke={ORANGE} strokeWidth={5} />
    <circle cx={118} cy={56} r={11} fill="none" stroke={ORANGE} strokeWidth={5} />
    <path d="M93 56 H107" stroke={ORANGE} strokeWidth={5} />
  </g>
);

// ---------- íconos propios ----------
export const Plane: React.FC<{ size: number; color?: string }> = ({ size, color = WHITE }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <path d="M-44 -4 L30 -6 Q46 -6 46 0 Q46 6 30 6 L-44 4 Z" fill={color} />
    <path d="M-6 -4 L-24 -40 L-12 -40 L18 -4 Z" fill={color} />
    <path d="M-6 4 L-24 40 L-12 40 L18 4 Z" fill={color} />
    <path d="M-38 -3 L-46 -20 L-38 -20 L-28 -3 Z" fill={color} />
    <path d="M-38 3 L-46 20 L-38 20 L-28 3 Z" fill={color} />
  </svg>
);
// medidor semicircular (conversión, productividad): v 0..1
export const Meter: React.FC<{ size: number; v: number; color?: string }> = ({ size, v, color = ORANGE }) => {
  const a = Math.PI * (1 - v);
  const R = 42;
  const ex = Math.cos(a) * R, ey = -Math.sin(a) * R;
  return (
    <svg width={size} height={size * 0.62} viewBox="-50 -50 100 62" style={{ overflow: "visible" }}>
      <path d="M-42 0 A42 42 0 0 1 42 0" {...lp("#5A5A5A", 10)} />
      {v > 0.005 && <path d={`M-42 0 A42 42 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`} {...lp(color, 10)} />}
      <path d={`M0 0 L${(Math.cos(a) * 32).toFixed(2)} ${(-Math.sin(a) * 32).toFixed(2)}`} {...lp(WHITE, 6)} />
      <circle r={7} fill={WHITE} />
    </svg>
  );
};
// página web con su medidor de conversión debajo
export const WebConv: React.FC<{ size: number; v: number; color?: string }> = ({ size, v, color }) => (
  <div style={{ position: "relative", width: size, height: size * 1.25 }}>
    <svg width={size} height={size * 0.8} viewBox="0 6 100 80" style={{ overflow: "visible", display: "block" }}>
      <rect x={6} y={14} width={88} height={68} rx={9} fill="#1A1A1A" stroke={WHITE} strokeWidth={5} />
      <path d="M6 30 H94" stroke={WHITE} strokeWidth={5} />
      {[17, 27, 37].map((x) => (
        <circle key={x} cx={x} cy={22} r={3.2} fill={ORANGE} />
      ))}
      <rect x={16} y={40} width={30} height={32} rx={5} fill={ORANGE} />
      <rect x={54} y={42} width={30} height={7} rx={3.5} fill={WHITE} />
      <rect x={54} y={55} width={22} height={7} rx={3.5} fill={WHITE} />
      <rect x={54} y={66} width={26} height={7} rx={3.5} fill={ORANGE} />
    </svg>
    <div style={{ position: "absolute", left: size * 0.2, top: size * 0.86 }}>
      <Meter size={size * 0.6} v={v} color={color} />
    </div>
  </div>
);
export const Bomb: React.FC<{ size: number; fuse?: number }> = ({ size, fuse = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <circle cx={46} cy={58} r={32} fill="#262626" stroke={WHITE} strokeWidth={4} />
    <rect x={56} y={18} width={18} height={14} rx={3} fill={WHITE} transform="rotate(35 65 25)" />
    <path d="M72 18 Q80 6 90 10" {...lp(WHITE, 4)} />
    <circle cx={90} cy={10} r={5 + 3 * Math.abs(Math.sin(fuse * 30))} fill={ORANGE} />
    <path d="M30 48 Q34 38 44 36" {...lp("#8A8A8A", 5)} />
  </svg>
);
// estallido (p 0..1): anillo naranja + rayos que se abren y se apagan
export const Burst: React.FC<{ r: number; p: number }> = ({ r, p }) => {
  if (p <= 0 || p >= 1) return null;
  const k = 1 - p;
  return (
    <svg width={r * 2} height={r * 2} viewBox="-100 -100 200 200" style={{ overflow: "visible", opacity: k }}>
      <circle r={20 + 70 * p} fill="none" stroke={ORANGE} strokeWidth={14 * k + 2} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const r0 = 30 + 50 * p, r1 = 50 + 60 * p;
        return <path key={i} d={`M${Math.cos(a) * r0} ${Math.sin(a) * r0} L${Math.cos(a) * r1} ${Math.sin(a) * r1}`} {...lp(i % 2 ? WHITE : ORANGE, 8)} />;
      })}
    </svg>
  );
};
export const Magnifier: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <circle cx={42} cy={42} r={26} fill="none" stroke={WHITE} strokeWidth={9} />
    <rect x={60} y={58} width={14} height={36} rx={6} fill={ORANGE} transform="rotate(-45 67 76)" />
  </svg>
);
export const PhoneIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size * 0.55} height={size} viewBox="0 0 55 100" style={{ overflow: "visible" }}>
    <rect x={4} y={3} width={47} height={94} rx={11} fill="#1E1E1E" stroke={WHITE} strokeWidth={5} />
    <rect x={10} y={16} width={35} height={66} rx={4} fill={ORANGE} />
    <path d="M18 50 Q27 38 36 50" {...lp(WHITE, 4)} />
    <path d="M13 50 Q27 28 42 50" {...lp(WHITE, 4)} />
  </svg>
);
export const AppGrid: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={10 + c * 28} y={10 + r * 28} width={22} height={22} rx={6} fill={(r + c) % 2 ? WHITE : ORANGE} />))}
  </svg>
);
export const Dashboard: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <rect x={6} y={14} width={88} height={72} rx={9} fill="#1A1A1A" stroke={WHITE} strokeWidth={5} />
    <rect x={18} y={56} width={10} height={20} rx={2} fill={WHITE} />
    <rect x={34} y={44} width={10} height={32} rx={2} fill={WHITE} />
    <rect x={50} y={34} width={10} height={42} rx={2} fill={ORANGE} />
    <circle cx={76} cy={44} r={11} fill="none" stroke={ORANGE} strokeWidth={6} />
  </svg>
);
export const Sparkle: React.FC<{ size: number; color?: string }> = ({ size, color = WHITE }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <path d="M0 -46 Q6 -6 46 0 Q6 6 0 46 Q-6 6 -46 0 Q-6 -6 0 -46 Z" fill={color} />
  </svg>
);
export const Palette: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 10 C80 10 94 32 90 52 C87 66 72 62 66 70 C60 80 72 90 56 90 C28 90 10 72 10 50 C10 28 28 10 50 10 Z" fill={WHITE} />
    <circle cx={34} cy={40} r={8} fill={ORANGE} />
    <circle cx={52} cy={28} r={8} fill={ORANGE_DEEP} />
    <circle cx={70} cy={38} r={8} fill="#FFB24D" />
    <circle cx={30} cy={62} r={8} fill="#8A8A8A" />
  </svg>
);
// cartel de tarea (tarjeta con líneas)
export const TaskCard: React.FC<{ w: number; lit?: boolean; label?: React.ReactNode }> = ({ w, lit, label }) => (
  <div style={{ width: w, height: w * 0.62, borderRadius: w * 0.1, background: lit ? grad : "#2A2A2A", border: `4px solid ${WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontWeight: W.semibold, fontSize: w * 0.105, color: WHITE, textAlign: "center", lineHeight: 1.15 }}>
    {label ?? (
      <svg width={w * 0.6} height={w * 0.34} viewBox="0 0 60 34">
        <rect x={0} y={2} width={60} height={7} rx={3.5} fill={WHITE} />
        <rect x={0} y={14} width={44} height={7} rx={3.5} fill={WHITE} />
        <rect x={0} y={26} width={52} height={7} rx={3.5} fill={lit ? WHITE : "#8A8A8A"} />
      </svg>
    )}
  </div>
);
// chip redondo con ícono
export const Chip: React.FC<{ r?: number; children: React.ReactNode; lit?: boolean; red?: boolean }> = ({ r = 75, children, lit, red }) => (
  <div style={{ width: r * 2, height: r * 2, borderRadius: r, background: lit ? grad : "#1A1A1A", border: `5px solid ${red ? RED : WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
);
