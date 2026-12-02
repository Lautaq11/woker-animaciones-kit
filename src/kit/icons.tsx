import React from "react";
import { ORANGE, ORANGE_DEEP, RED, WHITE, orangeGlow, whiteGlow } from "./style";

// Íconos compartidos. Cada uno lleva el glow de su propio color (en chroma los glows se apagan solos).
export const lp = (c: string, w = 6) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
const DARK = "#2A0C00";

export const Pointer: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: whiteGlow }}>
    <path
      d="M38 12 a8 8 0 0 1 16 0 V46 a8 8 0 0 1 14 -2 a8 8 0 0 1 14 4 a8 8 0 0 1 12 6 V74 Q94 96 70 96 H54 Q42 96 34 86 L14 60 a8 8 0 0 1 12 -10 L38 62 Z"
      fill={WHITE}
    />
  </svg>
);

export const CheckCircle: React.FC<{ size: number; p?: number; color?: string }> = ({ size, p = 1, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: color === WHITE ? whiteGlow : orangeGlow }}>
    <circle r={42} fill={color} />
    <path d="M-20 0 L-6 14 L22 -14" {...lp(color === WHITE ? ORANGE : WHITE, 10)} pathLength={1} strokeDasharray={`${p} 1`} />
  </svg>
);

export const RedX: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: "var(--rg, drop-shadow(0 0 10px rgba(255,42,42,0.8)))" }}>
    <circle r={42} fill={RED} />
    <path d="M-16 -16 L16 16 M16 -16 L-16 16" {...lp(WHITE, 10)} />
  </svg>
);

export const Target: React.FC<{ size: number; arrow?: number }> = ({ size, arrow = 0 }) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ overflow: "visible", filter: orangeGlow }}>
    <circle r={50} {...lp(ORANGE, 8)} />
    <circle r={32} {...lp(ORANGE, 8)} />
    <circle r={14} fill={ORANGE} />
    {arrow > 0 && (
      <g transform={`translate(${70 * (1 - arrow)} ${-70 * (1 - arrow)})`}>
        <path d="M2 -2 L62 -62" {...lp(WHITE, 7)} />
        <path d="M62 -62 L62 -44 M62 -62 L44 -62 M54 -54 L54 -36 M54 -54 L36 -54" {...lp(WHITE, 5)} />
        <path d="M0 0 L14 -4 L4 -14 Z" fill={WHITE} />
      </g>
    )}
  </svg>
);

export const Gear: React.FC<{ size: number; rot?: number; color?: string }> = ({ size, rot = 0, color = ORANGE }) => {
  const teeth = Array.from({ length: 8 }).map((_, i) => (
    <rect key={i} x={-7} y={-46} width={14} height={16} rx={3} fill={color} transform={`rotate(${i * 45})`} />
  ));
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: color === WHITE ? whiteGlow : orangeGlow }}>
      <g transform={`rotate(${rot})`}>
        {teeth}
        <circle r={33} fill={color} />
        <circle r={13} fill={DARK} opacity={0.45} />
      </g>
    </svg>
  );
};
export const Gears: React.FC<{ size: number; rot: number }> = ({ size, rot }) => (
  <div style={{ position: "relative", width: size, height: size }}>
    <div style={{ position: "absolute", left: 0, top: size * 0.12 }}>
      <Gear size={size * 0.62} rot={rot} />
    </div>
    <div style={{ position: "absolute", left: size * 0.5, top: size * 0.42 }}>
      <Gear size={size * 0.46} rot={-rot * 1.35 + 22} color={ORANGE_DEEP} />
    </div>
  </div>
);

export const Bulb: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M50 8 C28 8 16 24 16 40 C16 54 26 60 32 70 H68 C74 60 84 54 84 40 C84 24 72 8 50 8 Z" fill={ORANGE} />
    <rect x={34} y={74} width={32} height={8} rx={3} fill={ORANGE} />
    <rect x={38} y={86} width={24} height={8} rx={4} fill={ORANGE} />
  </svg>
);

// Glifo grande ("?" o "!") dentro de un círculo naranja
export const GlyphBadge: React.FC<{ size: number; glyph: "?" | "!" }> = ({ size, glyph }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <circle r={44} fill={ORANGE} />
    {glyph === "?" ? (
      <>
        <path d="M-14 -14 Q-14 -30 0 -30 Q16 -30 16 -16 Q16 -6 4 -2 Q0 0 0 10" {...lp(WHITE, 9)} />
        <circle cx={0} cy={24} r={6} fill={WHITE} />
      </>
    ) : (
      <>
        <path d="M0 -30 V8" {...lp(WHITE, 11)} />
        <circle cx={0} cy={24} r={7} fill={WHITE} />
      </>
    )}
  </svg>
);

// Brote que crece (potencial)
export const Sprout: React.FC<{ size: number; grow: number }> = ({ size, grow }) => {
  const g = Math.max(0, Math.min(1, grow));
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
      <path d="M22 82 H78 L72 98 H28 Z" fill={ORANGE_DEEP} />
      <path d={`M50 82 V${82 - 46 * g}`} {...lp(ORANGE, 6)} />
      <g transform={`translate(50 ${82 - 34 * g}) scale(${g})`}>
        <path d="M0 0 C-10 -18 -30 -18 -36 -10 C-26 0 -10 4 0 0 Z" fill={ORANGE} />
        <path d="M0 -10 C10 -28 30 -28 36 -20 C26 -10 10 -6 0 -10 Z" fill={ORANGE} />
      </g>
    </svg>
  );
};

// Maletín con estrellas (experiencia)
export const Briefcase: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M38 28 V20 Q38 14 44 14 H56 Q62 14 62 20 V28" {...lp(ORANGE, 6)} />
    <rect x={10} y={28} width={80} height={58} rx={10} fill={ORANGE} />
    <rect x={10} y={50} width={80} height={6} fill={DARK} opacity={0.3} />
    <rect x={44} y={46} width={12} height={14} rx={3} fill={ORANGE_DEEP} />
  </svg>
);
export const Star: React.FC<{ size: number; color?: string }> = ({ size, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: color === WHITE ? whiteGlow : orangeGlow }}>
    <path d="M0 -44 L12 -14 L44 -12 L19 8 L28 40 L0 22 L-28 40 L-19 8 L-44 -12 L-12 -14 Z" fill={color} />
  </svg>
);

export const ChatBubble: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M14 18 H86 Q94 18 94 26 V64 Q94 72 86 72 H42 L24 88 V72 H14 Q6 72 6 64 V26 Q6 18 14 18 Z" fill={ORANGE} />
    {[30, 50, 70].map((x) => (
      <circle key={x} cx={x} cy={45} r={6} fill={DARK} opacity={0.4} />
    ))}
  </svg>
);
export const PackageBox: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M50 12 L88 30 L50 48 L12 30 Z" fill={ORANGE} />
    <path d="M12 30 L50 48 L50 92 L12 74 Z" fill={ORANGE_DEEP} />
    <path d="M88 30 L50 48 L50 92 L88 74 Z" fill={ORANGE} />
    <path d="M31 21 L69 39 L69 52" {...lp(DARK, 4)} opacity={0.4} />
  </svg>
);
export const Shelves: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M10 8 V96 M90 8 V96" {...lp(ORANGE, 7)} />
    {[34, 62, 90].map((y) => (
      <path key={y} d={`M10 ${y} H90`} {...lp(ORANGE, 6)} />
    ))}
    {[
      [18, 16, 20, 16],
      [44, 18, 18, 14],
      [66, 14, 16, 18],
      [20, 44, 22, 16],
      [50, 42, 30, 18],
      [18, 72, 16, 16],
      [40, 70, 18, 18],
      [64, 74, 20, 14],
    ].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx={2} fill={ORANGE_DEEP} />
    ))}
  </svg>
);

// Balanza que se inclina (depende)
export const Scale: React.FC<{ size: number; tilt: number }> = ({ size, tilt }) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M0 -44 V44 M-26 48 H26" {...lp(ORANGE, 7)} />
    <circle cy={-46} r={6} fill={ORANGE} />
    <g transform={`rotate(${tilt} 0 -36)`}>
      <path d="M-46 -36 H46" {...lp(ORANGE, 6)} />
      {[-46, 46].map((x) => (
        <g key={x} transform={`translate(${x} -36) rotate(${-tilt})`}>
          <path d="M0 0 L-14 26 M0 0 L14 26" {...lp(ORANGE, 3)} />
          <path d="M-20 26 H20 Q14 40 0 40 Q-14 40 -20 26 Z" fill={ORANGE} />
        </g>
      ))}
    </g>
  </svg>
);

// Silla de oficina (un puesto / posición)
export const Chair: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <rect x={28} y={6} width={44} height={44} rx={10} fill={ORANGE} />
    <rect x={20} y={54} width={60} height={12} rx={6} fill={ORANGE} />
    <path d="M50 66 V84 M30 94 L50 84 L70 94" {...lp(ORANGE_DEEP, 6)} />
  </svg>
);

// Claqueta (edición de video)
export const Clapper: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <g transform="rotate(-12 12 40)">
      <rect x={10} y={22} width={80} height={16} rx={3} fill={ORANGE} />
      {[22, 42, 62].map((x) => (
        <path key={x} d={`M${x} 22 L${x + 10} 38`} {...lp(DARK, 5)} opacity={0.4} />
      ))}
    </g>
    <rect x={10} y={42} width={80} height={48} rx={6} fill={ORANGE} />
    <path d="M42 54 L62 66 L42 78 Z" fill={DARK} opacity={0.4} />
  </svg>
);

// Medidor vertical de habilidad
export const SkillBar: React.FC<{ level: number; h?: number; w?: number }> = ({ level, h = 220, w = 54 }) => (
  <div style={{ position: "relative", width: w, height: h }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 14, border: `4px solid ${WHITE}`, filter: whiteGlow, boxSizing: "border-box" }} />
    <div
      style={{
        position: "absolute",
        left: 10,
        right: 10,
        bottom: 10,
        height: (h - 20) * Math.max(0, Math.min(1, level)),
        borderRadius: 8,
        background: `linear-gradient(180deg, ${ORANGE}, ${ORANGE_DEEP})`,
        filter: orangeGlow,
      }}
    />
  </div>
);

// Silueta punteada de "lugar vacío" en el equipo
export const EmptySlot: React.FC<{ size: number }> = ({ size }) => (
  <svg width={(size * 620) / 800} height={size} viewBox="0 0 620 800" style={{ overflow: "visible", filter: whiteGlow }}>
    <circle cx={310} cy={169} r={160} {...lp(WHITE, 14)} strokeDasharray="38 30" />
    <path d="M14 735 A296 362 0 0 1 606 735 L606 742 A296 50 0 0 1 14 742 Z" {...lp(WHITE, 14)} strokeDasharray="38 30" />
    <path d="M310 470 V650 M220 560 H400" {...lp(ORANGE, 28)} />
  </svg>
);

// Anillo de cuenta regresiva
export const TimerRing: React.FC<{ size: number; p: number }> = ({ size, p }) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ overflow: "visible" }}>
    <circle r={50} {...lp(WHITE, 5)} opacity={0.35} style={{ filter: whiteGlow }} />
    <circle r={50} {...lp(ORANGE, 8)} pathLength={1} strokeDasharray={`${1 - p} 1`} transform="rotate(-90)" style={{ filter: orangeGlow }} />
    <path d="M0 0 V-30" {...lp(WHITE, 6)} transform={`rotate(${p * 360})`} style={{ filter: whiteGlow }} />
    <circle r={6} fill={WHITE} />
  </svg>
);

// ---------- Accesorios (coordenadas de cabeza: cabeza = círculo (100,52) r46; cuerpo x 16..184, y 102..256) ----------
export const BossAcc: React.FC = () => (
  <g>
    <path d="M100 70 C92 62 74 62 66 74 C76 72 86 78 100 76 C114 78 124 72 134 74 C126 62 108 62 100 70 Z" fill={ORANGE} />
    <path d="M92 104 L108 104 L104 114 L112 150 L100 162 L88 150 L96 114 Z" fill={ORANGE} />
  </g>
);
// Casco de obra calzado en la cabeza (fabricante / proveedor)
export const HardHat: React.FC = () => (
  <g>
    <path d="M50 30 Q52 -6 100 -6 Q148 -6 150 30 Z" fill={ORANGE} />
    <path d="M40 30 H160 Q162 40 150 40 H50 Q38 40 40 30 Z" fill={ORANGE_DEEP} />
    <path d="M96 -6 V30 M104 -6 V30" stroke={DARK} strokeWidth={3} opacity={0.25} />
  </g>
);
// Celular en la mano (influencer / creador)
export const PhoneAcc: React.FC<{ color?: string }> = ({ color = ORANGE }) => (
  <g>
    <rect x={150} y={128} width={34} height={58} rx={7} fill={color} />
    <rect x={155} y={135} width={24} height={40} rx={3} fill={DARK} opacity={0.35} />
  </g>
);

// ---------- Objetos ----------
export const Hoodie: React.FC<{ size: number; puff?: number; color?: string }> = ({ size, puff = 0, color = ORANGE }) => {
  const p = 1 + puff * 0.08;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
      <g transform={`translate(50 55) scale(${p}) translate(-50 -55)`}>
        <path d="M34 16 Q50 4 66 16 L84 24 Q94 30 94 42 V66 H80 V92 H20 V66 H6 V42 Q6 30 16 24 Z" fill={color} />
        <path d="M38 16 Q50 34 62 16" fill="none" stroke={DARK} strokeWidth={4} opacity={0.35} />
        <path d="M46 26 V40 M54 26 V40" stroke={WHITE} strokeWidth={3} strokeLinecap="round" opacity={0.85} />
        <rect x={32} y={58} width={36} height={14} rx={5} fill={DARK} opacity={0.22} />
      </g>
    </svg>
  );
};
export const Factory: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <rect x={70} y={10} width={14} height={40} fill={ORANGE_DEEP} />
    <path d="M8 92 V46 L30 58 V46 L52 58 V46 L74 58 V40 H92 V92 Z" fill={ORANGE} />
    {[18, 40, 62].map((x) => (
      <rect key={x} x={x} y={70} width={12} height={10} rx={2} fill={DARK} opacity={0.35} />
    ))}
  </svg>
);
export const Cloud: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60" style={{ overflow: "visible", filter: whiteGlow }}>
    <path d="M22 56 Q4 56 6 40 Q8 26 24 28 Q26 8 48 8 Q66 8 72 24 Q94 22 94 40 Q94 56 76 56 Z" fill={WHITE} />
  </svg>
);
// Tarjeta de video (contenido / anuncio)
export const VideoCard: React.FC<{ size: number; ad?: boolean }> = ({ size, ad = false }) => (
  <div style={{ position: "relative", width: size, height: size * 1.4 }}>
    <svg width={size} height={size * 1.4} viewBox="0 0 100 140" style={{ position: "absolute", inset: 0, overflow: "visible", filter: whiteGlow }}>
      <rect x={3} y={3} width={94} height={134} rx={14} {...lp(WHITE, 5)} />
    </svg>
    <svg width={size} height={size * 1.4} viewBox="0 0 100 140" style={{ position: "absolute", inset: 0, overflow: "visible", filter: orangeGlow }}>
      <path d="M38 50 L66 70 L38 90 Z" fill={ORANGE} />
      {ad && (
        <g transform="translate(70 18)">
          <rect x={-8} y={-8} width={34} height={22} rx={6} fill={ORANGE} />
          <path d="M-2 3 L6 -2 V12 Z M8 0 H18 V8 H8 Z" fill={WHITE} />
        </g>
      )}
    </svg>
  </div>
);
export const Coin: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="-20 -20 40 40" style={{ overflow: "visible", filter: orangeGlow }}>
    <circle r={17} fill={ORANGE} />
    <circle r={11} fill="none" stroke={DARK} strokeWidth={2.5} opacity={0.35} />
  </svg>
);
export const MoneyBag: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M38 12 H62 L56 26 H44 Z" fill={ORANGE} />
    <path d="M44 28 H56 C82 40 92 70 80 84 Q70 94 50 94 Q30 94 20 84 C8 70 18 40 44 28 Z" fill={ORANGE} />
    <path d="M58 52 Q50 46 44 50 Q38 56 50 60 Q62 64 56 72 Q50 76 42 70 M50 42 V80" {...lp(DARK, 5)} opacity={0.5} />
  </svg>
);
// Torta con una porción destacada (p.ej. 10%)
export const PieSlice: React.FC<{ size: number; frac: number; pull?: number }> = ({ size, frac, pull = 0 }) => {
  const a = frac * Math.PI * 2;
  const x = Math.sin(a) * 44;
  const y = -Math.cos(a) * 44;
  const mid = a / 2;
  const dx = Math.sin(mid) * 18 * pull;
  const dy = -Math.cos(mid) * 18 * pull;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ position: "absolute", inset: 0, overflow: "visible", filter: whiteGlow }}>
        <path d={`M0 0 L${x} ${y} A44 44 0 ${a > Math.PI ? 0 : 1} 1 0 -44 Z`} fill={WHITE} opacity={0.92} />
      </svg>
      <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ position: "absolute", inset: 0, overflow: "visible", filter: orangeGlow }}>
        <path d={`M${dx} ${dy} L${dx} ${dy - 44} A44 44 0 ${a > Math.PI ? 1 : 0} 1 ${x + dx} ${y + dy} Z`} fill={ORANGE} />
      </svg>
    </div>
  );
};
export const Robot: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M50 6 V18" {...lp(ORANGE, 5)} />
    <circle cx={50} cy={6} r={6} fill={ORANGE} />
    <rect x={14} y={18} width={72} height={58} rx={12} fill={ORANGE} />
    <rect x={28} y={36} width={14} height={14} rx={3} fill={DARK} opacity={0.5} />
    <rect x={58} y={36} width={14} height={14} rx={3} fill={DARK} opacity={0.5} />
    <path d="M32 62 H68" stroke={DARK} strokeWidth={5} strokeDasharray="6 4" opacity={0.5} />
    <rect x={4} y={36} width={10} height={22} rx={4} fill={ORANGE_DEEP} />
    <rect x={86} y={36} width={10} height={22} rx={4} fill={ORANGE_DEEP} />
  </svg>
);
export const FishHook: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <circle cx={56} cy={12} r={7} {...lp(ORANGE, 6)} />
    <path d="M56 19 V66 Q56 90 34 90 Q14 90 14 70 V62" {...lp(ORANGE, 8)} />
    <path d="M14 62 L4 74 M14 62 L24 72" {...lp(ORANGE, 7)} />
  </svg>
);
export const Hourglass: React.FC<{ size: number; p: number }> = ({ size, p }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M20 8 H80 M20 92 H80" {...lp(ORANGE, 8)} />
    <path d="M26 10 Q26 40 50 50 Q74 40 74 10 Z M26 90 Q26 60 50 50 Q74 60 74 90 Z" fill="none" stroke={ORANGE} strokeWidth={5} />
    <path d={`M${34 + 12 * p} ${18 + 24 * p} Q50 ${42} ${66 - 12 * p} ${18 + 24 * p} Z`} fill={ORANGE} opacity={1 - p * 0.9} />
    <path d={`M30 86 Q50 ${86 - 34 * p} 70 86 Z`} fill={ORANGE} />
  </svg>
);
// Documento / guion
export const DocIcon: React.FC<{ size: number; lines?: number }> = ({ size, lines = 5 }) => (
  <div style={{ position: "relative", width: size * 0.8, height: size }}>
    <svg width={size * 0.8} height={size} viewBox="0 0 80 100" style={{ position: "absolute", inset: 0, overflow: "visible", filter: whiteGlow }}>
      <path d="M6 4 H56 L76 24 V96 H6 Z" {...lp(WHITE, 4)} />
      <path d="M56 4 V24 H76" {...lp(WHITE, 4)} />
      {Array.from({ length: lines }).map((_, i) => (
        <rect key={i} x={16} y={36 + i * 11} width={i === lines - 1 ? 30 : 50} height={5} rx={2.5} fill={WHITE} opacity={0.85} />
      ))}
    </svg>
  </div>
);

// Torta en dos piezas separables (mismo viewBox -60..60): el resto blanco y la porción naranja.
// Así la porción puede separarse, convertirse en monedas, etc., sin "copiar" la torta entera.
const wedgeGeom = (frac: number) => {
  const a = frac * Math.PI * 2;
  return { a, x: Math.sin(a) * 44, y: -Math.cos(a) * 44, mid: a / 2 };
};
export const PieRest: React.FC<{ size: number; frac: number }> = ({ size, frac }) => {
  const { a, x, y } = wedgeGeom(frac);
  return (
    <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ overflow: "visible", filter: whiteGlow }}>
      <path d={`M0 0 L${x} ${y} A44 44 0 ${a > Math.PI ? 0 : 1} 1 0 -44 Z`} fill={WHITE} opacity={0.92} />
    </svg>
  );
};
// Porción naranja; `pull` la separa hacia afuera, `shrink` la achica hacia su centro (0..1)
export const PieWedge: React.FC<{ size: number; frac: number; pull?: number; shrink?: number }> = ({ size, frac, pull = 0, shrink = 0 }) => {
  const { a, x, y, mid } = wedgeGeom(frac);
  const dx = Math.sin(mid) * 18 * pull;
  const dy = -Math.cos(mid) * 18 * pull;
  const cx = Math.sin(mid) * 26 + dx;
  const cy = -Math.cos(mid) * 26 + dy;
  const s = 1 - shrink;
  return (
    <svg width={size} height={size} viewBox="-60 -60 120 120" style={{ overflow: "visible", filter: orangeGlow }}>
      <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>
        <path d={`M${dx} ${dy} L${dx} ${dy - 44} A44 44 0 ${a > Math.PI ? 1 : 0} 1 ${x + dx} ${y + dy} Z`} fill={ORANGE} />
      </g>
    </svg>
  );
};
// Centro de la porción (en px de pantalla, relativo al centro de la torta) para hacer salir monedas de ahí
export const wedgeCenter = (size: number, frac: number, pull = 1) => {
  const mid = frac * Math.PI;
  const k = size / 120;
  return { x: Math.sin(mid) * (26 + 18 * pull) * k, y: -Math.cos(mid) * (26 + 18 * pull) * k };
};
