import React from "react";
import { Img, interpolateColors, staticFile } from "remotion";
import { ORANGE, ORANGE_DEEP, RED, WHITE, orangeGlow, whiteGlow } from "./style";
import { lp } from "./icons";

const DARK = "#2A0C00";

// Local / tienda online (Mercado Libre genérico, sin logo)
// Regla: si se habla de Mercado Libre, el logo va encima de la tienda (`ml`).
export const StoreIcon: React.FC<{ size: number; color?: string; ml?: number }> = ({ size, color = ORANGE, ml = 0 }) => (
  <div style={{ position: "relative", width: size, height: size }}>
    {ml > 0 && (
      <Img
        src={staticFile("ml_logo.png")}
        style={{
          position: "absolute",
          left: size * 0.2,
          top: -size * 0.52,
          width: size * 0.6,
          height: size * 0.6,
          transform: `scale(${ml})`,
          transformOrigin: "50% 100%",
        }}
      />
    )}
  <svg width={size} height={size} viewBox="0 0 120 110" style={{ overflow: "visible", filter: orangeGlow }}>
    <rect x={10} y={4} width={100} height={8} rx={3} fill={color} />
    <path d="M6 14 H114 V30 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 Z" fill={color} />
    <rect x={16} y={40} width={6} height={30} fill={color} />
    <rect x={98} y={40} width={6} height={30} fill={color} />
    <rect x={10} y={68} width={100} height={40} rx={4} fill={color} />
    <rect x={20} y={76} width={30} height={6} rx={2} fill={DARK} opacity={0.35} />
  </svg>
  </div>
);

export const Padlock: React.FC<{ size: number; open?: number }> = ({ size, open = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: whiteGlow }}>
    <path d={`M30 46 V32 Q30 12 50 12 Q70 12 70 32 V${46 - 22 * open}`} {...lp(WHITE, 9)} transform={`translate(${-14 * open} ${-10 * open})`} />
    <rect x={20} y={44} width={60} height={46} rx={10} fill={WHITE} />
    <circle cx={50} cy={64} r={7} fill={DARK} opacity={0.5} />
    <rect x={47} y={66} width={6} height={12} rx={3} fill={DARK} opacity={0.5} />
  </svg>
);

export const Calendar: React.FC<{ size: number; day?: number }> = ({ size, day = 1 }) => (
  <div style={{ position: "relative", width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible", filter: whiteGlow }}>
      <rect x={8} y={16} width={84} height={76} rx={10} {...lp(WHITE, 5)} />
      <path d="M8 36 H92 M30 8 V24 M70 8 V24" {...lp(WHITE, 5)} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={18 + (i % 4) * 18} y={44 + Math.floor(i / 4) * 15} width={10} height={8} rx={2} fill={WHITE} opacity={0.6} />
      ))}
    </svg>
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible", filter: orangeGlow }}>
      <circle cx={18 + ((day - 1) % 4) * 18 + 5} cy={44 + Math.floor((day - 1) / 4) * 15 + 4} r={8} fill={ORANGE} />
    </svg>
  </div>
);

export const Teddy: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <circle cx={30} cy={22} r={11} fill={ORANGE_DEEP} />
    <circle cx={70} cy={22} r={11} fill={ORANGE_DEEP} />
    <circle cx={50} cy={36} r={22} fill={ORANGE} />
    <ellipse cx={50} cy={74} rx={26} ry={22} fill={ORANGE} />
    <circle cx={42} cy={33} r={3} fill={DARK} opacity={0.6} />
    <circle cx={58} cy={33} r={3} fill={DARK} opacity={0.6} />
    <ellipse cx={50} cy={43} rx={7} ry={5} fill={DARK} opacity={0.3} />
  </svg>
);

export const WarnFlag: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <path d="M0 -42 L44 36 H-44 Z" fill={RED} stroke={RED} strokeWidth={6} strokeLinejoin="round" />
    <path d="M0 -14 V12" {...lp(WHITE, 9)} />
    <circle cx={0} cy={24} r={5} fill={WHITE} />
  </svg>
);

export const HouseIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M8 46 L50 10 L92 46 Z" fill={ORANGE_DEEP} />
    <rect x={18} y={44} width={64} height={48} fill={ORANGE} />
    <rect x={42} y={62} width={16} height={30} rx={2} fill={DARK} opacity={0.35} />
    <rect x={24} y={54} width={12} height={12} rx={2} fill={DARK} opacity={0.3} />
    <rect x={64} y={54} width={12} height={12} rx={2} fill={DARK} opacity={0.3} />
  </svg>
);

// Lote con cerca (terreno)
export const Plot: React.FC<{ w: number; h: number; color?: string }> = ({ w, h, color = WHITE }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", filter: color === WHITE ? whiteGlow : orangeGlow }}>
    <path d={`M4 ${h - 4} H${w - 4}`} {...lp(color, 5)} />
    {Array.from({ length: Math.floor(w / 40) + 1 }).map((_, i) => (
      <path key={i} d={`M${8 + i * 40} ${h - 4} V${h - 40}`} {...lp(color, 5)} />
    ))}
    <path d={`M4 ${h - 26} H${w - 4}`} {...lp(color, 4)} />
  </svg>
);

// Edificio de N pisos; el piso `lit` (1 = planta baja) se enciende
export const Building: React.FC<{ floors: number; lit: number; w?: number; fh?: number; grow?: number }> = ({ floors, lit, w = 200, fh = 46, grow = 1 }) => {
  const shown = Math.ceil(floors * grow);
  // cada piso crece en altura (sin saltos de un piso entero)
  const frac = (i: number) => Math.max(0, Math.min(1, floors * grow - i));
  return (
    <div style={{ position: "relative", width: w, height: floors * fh }}>
      {Array.from({ length: shown }).map((_, i) => {
        const floor = i + 1;
        const on = floor === lit;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              bottom: i * fh,
              width: w,
              height: fh * frac(i),
              overflow: "hidden",
              boxSizing: "border-box",
              border: `3px solid ${WHITE}`,
              borderBottom: i === 0 ? `3px solid ${WHITE}` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            {[0, 1, 2, 3].map((k) => (
              <div key={k} style={{ width: 22, height: fh * 0.5, borderRadius: 3, background: on ? ORANGE : "rgba(255,255,255,0.5)" }} />
            ))}
          </div>
        );
      })}
    </div>
  );
};

// Lista de resultados de búsqueda (una página)
export const SearchPage: React.FC<{ w?: number; highlight?: number; rows?: number; hp?: number }> = ({ w = 520, highlight = -1, rows = 6, hp = 1 }) => (
  <div style={{ position: "relative", width: w, height: 70 + rows * 62 }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 48, borderRadius: 24, border: `4px solid ${WHITE}`, boxSizing: "border-box" }} />
    <svg width={40} height={40} viewBox="0 0 100 100" style={{ position: "absolute", left: w - 52, top: 4 }}>
      <circle cx={42} cy={42} r={24} {...lp(WHITE, 10)} />
      <path d="M60 60 L84 84" {...lp(WHITE, 12)} />
    </svg>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: 0, top: 70 + i * 62 }}>
        <div style={{ width: w * (0.55 + ((i * 37) % 30) / 100), height: 16, borderRadius: 8, background: i === highlight ? interpolateColors(hp, [0, 1], [WHITE, ORANGE]) : WHITE, opacity: i === highlight ? 0.85 + 0.15 * hp : 0.85 }} />
        <div style={{ marginTop: 10, width: w * 0.8, height: 10, borderRadius: 5, background: WHITE, opacity: 0.4 }} />
      </div>
    ))}
  </div>
);

export const Megaphone: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M14 40 L14 62 L32 62 L76 84 L76 18 L32 40 Z" fill={ORANGE} />
    <path d="M30 62 L38 86 L48 86 L42 64 Z" fill={ORANGE_DEEP} />
    <path d="M86 36 Q96 51 86 66" {...lp(ORANGE, 6)} />
  </svg>
);

// Auto de perfil con medidor de nafta
export const Car: React.FC<{ size: number; fuel: number; shake?: number }> = ({ size, fuel, shake = 0 }) => (
  <div style={{ position: "relative", width: size, height: size * 0.62, transform: `translateX(${shake}px)` }}>
    <svg width={size} height={size * 0.62} viewBox="0 0 160 100" style={{ position: "absolute", inset: 0, overflow: "visible", filter: orangeGlow }}>
      <path d="M10 66 V52 Q10 44 20 42 L44 38 L62 18 Q66 14 74 14 H112 Q120 14 124 20 L138 40 Q152 42 152 54 V66 Z" fill={ORANGE} />
      <path d="M70 22 H108 L118 38 H58 Z" fill={DARK} opacity={0.35} />
      <circle cx={42} cy={70} r={16} fill={ORANGE_DEEP} />
      <circle cx={122} cy={70} r={16} fill={ORANGE_DEEP} />
      <circle cx={42} cy={70} r={6} fill={DARK} opacity={0.4} />
      <circle cx={122} cy={70} r={6} fill={DARK} opacity={0.4} />
    </svg>
    {/* medidor de nafta */}
    <svg width={size * 0.36} height={size * 0.36} viewBox="-60 -60 120 80" style={{ position: "absolute", left: size * 0.32, top: -size * 0.42, overflow: "visible", filter: whiteGlow }}>
      <path d="M-46 0 A46 46 0 0 1 46 0" {...lp(WHITE, 6)} />
      <path d="M-46 0 A46 46 0 0 1 -36 -28" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={0} x2={-38} y2={0} {...lp(ORANGE, 6)} transform={`rotate(${fuel * 180})`} />
      <circle r={7} fill={WHITE} />
    </svg>
  </div>
);

export const Balaclava: React.FC<{ size: number; color?: string; sparkle?: number }> = ({ size, color = ORANGE, sparkle = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <path d="M22 92 V46 Q22 10 50 10 Q78 10 78 46 V92 Z" fill={color} />
    <rect x={32} y={40} width={36} height={14} rx={7} fill={DARK} opacity={0.55} />
    <ellipse cx={50} cy={70} rx={9} ry={6} fill={DARK} opacity={0.45} />
    <path d="M22 84 H78" stroke={DARK} strokeWidth={4} opacity={0.2} />
    {sparkle > 0 && (
      <g transform={`translate(84 16) scale(${sparkle})`}>
        <path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill={WHITE} />
      </g>
    )}
  </svg>
);

// Contenedor marítimo (vista lateral)
export const Container: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 240 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <rect x={2} y={2} width={236} height={96} rx={6} fill={ORANGE} />
    {Array.from({ length: 11 }).map((_, i) => (
      <rect key={i} x={14 + i * 20} y={12} width={8} height={76} rx={3} fill={DARK} opacity={0.22} />
    ))}
  </svg>
);

export const Shaker: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: orangeGlow }}>
    <rect x={30} y={6} width={40} height={14} rx={5} fill={ORANGE_DEEP} />
    <path d="M28 20 H72 L66 94 H34 Z" fill={ORANGE} />
    <path d="M36 44 H64" stroke={DARK} strokeWidth={4} opacity={0.3} />
    <path d="M38 62 H62" stroke={DARK} strokeWidth={4} opacity={0.3} />
  </svg>
);

// Escritorio de altura regulable; `quality` engrosa la tapa y agrega motor
export const Desk: React.FC<{ size: number; thick?: number; motor?: number; lift?: number; color?: string }> = ({ size, thick = 0, motor = 0, lift = 0, color = ORANGE }) => {
  const top = 30 - lift * 14;
  const th = 6 + thick * 8;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: color === WHITE ? whiteGlow : orangeGlow }}>
      <rect x={8} y={top} width={84} height={th} rx={2} fill={color} />
      <rect x={22} y={top + th} width={8} height={88 - top - th} fill={color} />
      <rect x={70} y={top + th} width={8} height={88 - top - th} fill={color} />
      <rect x={10} y={88} width={32} height={6} rx={3} fill={color} />
      <rect x={58} y={88} width={32} height={6} rx={3} fill={color} />
      {motor > 0 && <rect x={38} y={top + th + 2} width={24 * motor} height={10} rx={3} fill={color === WHITE ? ORANGE : WHITE} />}
    </svg>
  );
};

export const PriceTag: React.FC<{ size: number; color?: string }> = ({ size, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: color === WHITE ? whiteGlow : orangeGlow }}>
    <path d="M10 14 H56 L90 50 L56 86 H10 Z" fill={color} />
    <circle cx={28} cy={50} r={9} fill={DARK} opacity={0.4} />
  </svg>
);

// Flecha simple (dirección en grados: 0 = arriba)
export const Arrow: React.FC<{ size: number; dir?: number; color?: string }> = ({ size, dir = 0, color = ORANGE }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: color === WHITE ? whiteGlow : orangeGlow, transform: `rotate(${dir}deg)` }}>
    <path d="M0 40 V-30" {...lp(color, 12)} />
    <path d="M-26 -8 L0 -36 L26 -8" {...lp(color, 12)} />
  </svg>
);

// Carrito de compra (venta)
export const Cart: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", filter: whiteGlow }}>
    <path d="M6 16 H22 L32 66 H80 L90 30 H26" {...lp(WHITE, 7)} />
    <circle cx={38} cy={82} r={7} fill={WHITE} />
    <circle cx={74} cy={82} r={7} fill={WHITE} />
  </svg>
);
