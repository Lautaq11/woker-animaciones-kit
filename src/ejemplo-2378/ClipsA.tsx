import React from "react";
import { Caption, Hi, ORANGE, Person, Place, RED, WHITE, W, fontFamily } from "../kit/style";
import { CheckCircle, Coin, GlyphBadge, RedX } from "../kit/icons";
import { Calendar, Desk, Megaphone } from "../kit/icons2";
import type { Cue } from "../kit/sfx";
import { BrowserIcon, PercentTag, Truck } from "../kit/tx";
import type { TxProps } from "../kit/types";
import { CardIcon, Dash, Down, Floor, Gone, Heart, ML, MLLogo, Num, Pill, Q, Shield, Stage, Stars, T, Tag, VBar, grad, tx, useFx } from "./common";

const GREYBAR = "#BDBDBD";
const flipLabel = (f: number, a: React.ReactNode, b: React.ReactNode) => ({ sy: Math.abs(1 - 2 * f), node: f < 0.5 ? a : b });

// ============ 01 · 0:54.6 · ¿Cuál es el principal problema de vender en Mercado Libre? ¿La comisión alta? ============
export const C01: React.FC<TxProps> = (p) => {
  const { at, lin, mix, focus, head, yes } = useFx();
  const P = focus(0.0, 0.7, [640, 660], 1, 1.25, [960, 660]);
  const S = focus(2.6, 3.2, [1300, 600], 1, 1.3, [960, 600]);
  const q = at(1.3, 11) * (1 - lin(5.4, 5.7));
  const go = lin(5.7, 6.5);
  const tagS = at(5.6, 12);
  const pH = head([[0, 0], [1.0, 0, 0, -8], [2.9, 0.8], [4.0, 0.2], [6.3, 0.5, 0, -12], [7.8, 0.2, 0, 0]], { nod: yes(7.8, 0.8, 22) });
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 1.3, s: "pop2" }, { at: 2.6, s: "pop" }, { at: 3.2, s: "whoosh", vol: 0.5 }, { at: 5.6, s: "whoosh", vol: 0.6 }, { at: 6.4, s: "pop2" },
    { at: 7.9, s: "coin", vol: 0.6 }, { at: 8.1, s: "coin2", vol: 0.5 }, { at: 8.3, s: "coin", vol: 0.5 },
    ...T(p, [{ at: 3.8, s: "tick" }, { at: 6.9, s: "tick" }]),
  ];
  return (
    <Stage start={54.6} p={p} cues={cues}>
      {/* la comisión sale de detrás de la tienda y viaja al medio */}
      {tagS > 0.01 && (
        <Place x={mix(S.x, 960, go)} y={mix(S.y, 330, go)} scale={tagS * mix(0.5, 1, go)}>
          <PercentTag size={170} />
        </Place>
      )}
      {[0, 1, 2].map((i) => (
        <Place key={i} x={860 + i * 100} y={210 - (i % 2) * 30} scale={at(7.9 + i * 0.2, 11)}>
          <Coin size={60} />
        </Place>
      ))}
      <Place x={S.x} y={S.y} scale={S.scale}>
        <ML size={250} logo={at(3.0, 12)} />
      </Place>
      <Place x={P.x} y={P.y} scale={P.scale}>
        <Person size={340} {...pH} />
      </Place>
      <Place x={720} y={420} scale={q}>
        <GlyphBadge size={110} glyph="?" />
      </Place>
      {tx(p) && (
        <>
          <Caption start={3.8} until={6.4} x={960} y={930} size={32}>
            ¿El principal <Hi>problema</Hi>?
          </Caption>
          <Caption start={6.9} x={960} y={490} size={32}>
            ¿La <Hi>comisión</Hi> alta?
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 02 · 1:07.7 · Escritorio USD 356 ≈ $560.000; la gente lo quiere en cuotas; ML te cobra las cuotas ============
export const C02: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, focus, head, no, bump } = useFx();
  const d = ease(6.0, 6.8);
  const deskX = mix(960, 520, d), deskS = mix(1, 0.78, d);
  const price = flipLabel(lin(3.3, 3.7), <>USD 356</>, <>$ 560.000</>);
  const P = focus(6.3, 99, [1400, 660], 1, 1, [1400, 660]);
  const card = at(7.0, 11);
  const xMark = at(8.2, 10) * (1 - lin(9.9, 10.2));
  const down = at(9.0, 11) * (1 - lin(9.9, 10.2));
  const S = focus(10.3, 99, [960, 580], 1, 1.3, [960, 580]);
  const pH = head([[6.3, -0.3], [7.2, 0.2, 0, -6], [10.6, -0.7], [12.4, -0.4, 0, 8]], { look: no(8.4, 1.0, 0.5) });
  const cues: Cue[] = [
    { at: 0.3, s: "pop" }, { at: 1.7, s: "pop2" }, { at: 3.3, s: "whip", vol: 0.5 }, { at: 6.0, s: "slide", vol: 0.5 }, { at: 6.3, s: "pop" }, { at: 7.0, s: "pop2" },
    { at: 8.2, s: "error", vol: 0.6 }, { at: 9.0, s: "shrink", vol: 0.5 }, { at: 10.3, s: "pop" },
    { at: 11.6, s: "whoosh", vol: 0.5 }, { at: 12.0, s: "coin" }, { at: 12.2, s: "coin2" }, { at: 12.4, s: "coin" },
    ...T(p, [{ at: 7.7, s: "tick" }, { at: 12.9, s: "tick" }]),
  ];
  return (
    <Stage start={67.7} p={p} cues={cues}>
      <Place x={deskX} y={mix(420, 470, d)} scale={at(0.3, 12) * deskS}>
        <Desk size={380} />
      </Place>
      <Place x={deskX} y={mix(700, 690, d)} scale={at(1.7, 11) * deskS}>
        <div style={{ transform: `scaleY(${price.sy})` }}>
          <Pill label={price.node} size={52} />
        </div>
      </Place>
      {/* Mercado Libre aparece en el medio y se queda con las cuotas */}
      <Place x={S.x} y={S.y} scale={S.scale * bump(12.0, 0.08) * bump(12.4, 0.06)}>
        <ML size={210} logo={at(10.6, 12)} />
      </Place>
      {[0, 1, 2].map((i) => {
        const k = lin(11.6 + i * 0.2, 12.0 + i * 0.2);
        return k > 0 && k < 1 ? (
          <Place key={i} x={mix(1400, 960, k)} y={mix(330, 520, k) - Math.sin(Math.PI * k) * 80} scale={1 - 0.4 * k}>
            <Coin size={58} />
          </Place>
        ) : null;
      })}
      <Place x={1090} y={430} scale={at(12.4, 11)}>
        <PercentTag size={90} />
      </Place>
      <Place x={P.x} y={P.y} scale={at(6.3, 12)}>
        <Person size={330} {...pH} />
      </Place>
      <Place x={1400} y={350} scale={card}>
        <Gone g={xMark > 0.5 ? 0.6 : 0}>
          <CardIcon size={170} label="6×" />
        </Gone>
      </Place>
      <Place x={1400} y={350} scale={xMark}>
        <RedX size={100} />
      </Place>
      <Place x={1560} y={560} scale={down}>
        <Down size={100} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={7.7} until={11.5} x={1400} y={240} size={30}>
            En <Hi>cuotas</Hi>
          </Caption>
          <Caption start={12.9} x={960} y={880} size={32}>
            Mercado Libre te <Hi>cobra las cuotas</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 03 · 1:43.6 · La cuenta: 356 = costo 98 + Mercado Libre 124 + me queda 134 ============
export const C03: React.FC<TxProps> = (p) => {
  const { at, lin, ease, focus, bump } = useFx();
  const X0 = 360, Y = 500, H = 110, K = 1200 / 356;
  const segs = [
    { v: 98, t0: 3.1, fill: GREYBAR },
    { v: 124, t0: 6.8, fill: WHITE },
    { v: 134, t0: 8.4, fill: grad },
  ];
  let acc = X0;
  const geo = segs.map((s) => {
    const g = { x: acc, w: s.v * K };
    acc += s.v * K;
    return g;
  });
  const total = at(2.0, 12) * (1 - lin(9.3, 9.6));
  const brace = lin(2.0, 2.4) * (1 - lin(9.3, 9.6));
  const eq = lin(9.7, 10.3);
  const out = ease(11.0, 11.7);
  const web = focus(12.4, 99, [960, 500], 1, 1.3, [960, 500]);
  const jx = geo[2].x;
  const cues: Cue[] = [
    { at: 0.2, s: "slide", vol: 0.4 }, { at: 2.0, s: "pop" }, { at: 3.1, s: "expand", vol: 0.5 }, { at: 6.8, s: "expand", vol: 0.5 }, { at: 7.1, s: "pop2" },
    { at: 8.4, s: "expand", vol: 0.5 }, { at: 8.8, s: "coin", vol: 0.6 }, { at: 9.7, s: "pluck" }, { at: 10.1, s: "pop" }, { at: 11.0, s: "shrink", vol: 0.6 }, { at: 12.4, s: "pop" }, { at: 14.2, s: "pop2" },
    ...T(p, [{ at: 3.8, s: "tick" }, { at: 7.6, s: "tick" }, { at: 9.1, s: "tick" }, { at: 14.6, s: "tick" }]),
  ];
  return (
    <Stage start={103.6} p={p} cues={cues}>
      {out < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out})`, transformOrigin: `960px ${Y}px` }}>
          {/* contorno del total */}
          <div style={{ position: "absolute", left: X0, top: Y - H / 2, width: 1200, height: H, borderRadius: 24, border: `5px dashed ${WHITE}`, boxSizing: "border-box", opacity: lin(0.2, 0.6) * (1 - lin(8.6, 8.9)) }} />
          {segs.map((s, i) => {
            const k = lin(s.t0, s.t0 + 0.6);
            const g = geo[i];
            const r = i === 0 ? "24px 0 0 24px" : i === 2 ? "0 24px 24px 0" : "0";
            return k > 0 ? (
              <div key={i} style={{ position: "absolute", left: g.x, top: Y - H / 2, width: g.w * k, height: H, borderRadius: r, background: s.fill, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, overflow: "hidden", transform: `scaleY(${bump(s.t0 + 0.6, 0.08)})` }}>
                {k > 0.8 && i === 1 && <MLLogo size={70} />}
                {k > 0.8 && <Num v={s.v} p={lin(s.t0 + 0.3, s.t0 + 0.9)} size={50} color={i === 2 ? WHITE : "#1A1A1A"} />}
              </div>
            ) : null;
          })}
          {/* llave del total arriba */}
          {brace > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={`M${X0 + 10} ${Y - 80} V${Y - 100} H${X0 + 1190} V${Y - 80}`} fill="none" stroke={WHITE} strokeWidth={5} strokeLinecap="round" opacity={brace} />
            </svg>
          )}
          <Place x={960} y={Y - 160} scale={total}>
            <Pill label="USD 356" size={50} />
          </Place>
          {/* ≈ entre lo que se queda Mercado Libre y lo que me queda */}
          {eq > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={`M${geo[1].x + geo[1].w / 2} ${Y - 70} Q${geo[1].x + geo[1].w / 2} ${Y - 150} ${jx - 70} ${Y - 150}`} fill="none" stroke={ORANGE} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${400 * eq} 999`} />
              <path d={`M${geo[2].x + geo[2].w / 2} ${Y - 70} Q${geo[2].x + geo[2].w / 2} ${Y - 150} ${jx + 70} ${Y - 150}`} fill="none" stroke={ORANGE} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${400 * eq} 999`} />
            </svg>
          )}
          <Place x={jx} y={Y - 150} scale={at(10.1, 11)}>
            <Pill label="≈" size={52} />
          </Place>
        </div>
      )}
      <Place x={web.x} y={web.y} scale={web.scale}>
        <BrowserIcon size={300} />
      </Place>
      <Place x={1110} y={370} scale={at(14.2, 11)}>
        <Q size={90} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={3.8} until={10.9} x={geo[0].x + geo[0].w / 2} y={Y + 105} size={30}>
            Costo
          </Caption>
          <Caption start={7.6} until={10.9} x={geo[1].x + geo[1].w / 2} y={Y + 105} size={30}>
            Mercado Libre
          </Caption>
          <Caption start={9.1} until={10.9} x={geo[2].x + geo[2].w / 2} y={Y + 105} size={30}>
            <Hi>Me queda</Hi>
          </Caption>
          <Caption start={14.6} x={960} y={760} size={32}>
            ¿Y por mi <Hi>página web</Hi>?
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 04 · 1:58.3 · La web tiene que dar la misma confianza: Mercado Pago, cuotas, garantía, reseñas. Cuotas ≈ 19 % ============
export const C04: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, focus, bump } = useFx();
  // fase 1: Mercado Libre (con su escudo) vs la web (escudo vacío)
  const webIn = focus(0.7, 1.5, [1360, 520], 1, 1.3, [960, 520]);
  const toC = ease(5.8, 6.6);
  const webX = mix(webIn.x, 960, toC), webY = mix(520, 500, toC), webS = webIn.scale * mix(1, 1.1, toC);
  const slot = at(3.0, 11) * (1 - lin(5.8, 6.2));
  const MLin = focus(4.4, 5.0, [560, 560], 1, 1.3, [960, 560]);
  const mlOut = ease(5.6, 6.3);
  const items = [
    { t0: 6.8, x: 560, y: 320, el: <CardIcon size={170} label="MP" />, label: <>Mercado <Hi>Pago</Hi></> },
    { t0: 8.2, x: 1360, y: 320, el: <Calendar size={130} day={6} />, label: <Hi>Cuotas</Hi> },
    { t0: 9.4, x: 560, y: 700, el: <Shield size={130} />, label: <Hi>Garantía</Hi> },
    { t0: 10.5, x: 1360, y: 700, el: <Stars size={230} />, label: <Hi>Reseñas</Hi> },
  ];
  const hit = items.reduce((a, it) => a * bump(it.t0 + 0.6, 0.06), 1);
  const ph1 = ease(13.6, 14.2);
  // fase 2: Mercado Pago vs Mercado Libre, comisión + cuotas
  const BASE = 880, KP = 13;
  const MPi = focus(14.0, 14.6, [640, 330], 1, 1.3, [960, 330]);
  const MLi = focus(15.8, 99, [1280, 360], 1, 1.3, [1280, 360]);
  const mpCom = 6 * KP * lin(15.0, 15.6);
  const mpCuo = 13 * KP * lin(18.0, 20.3);
  const mlCom = 14 * KP * lin(16.0, 16.5);
  const mlCuo = 13.4 * KP * lin(16.3, 16.8);
  const calFly = lin(17.4, 18.1);
  const cues: Cue[] = [
    { at: 0.7, s: "pop" }, { at: 1.5, s: "whoosh", vol: 0.5 }, { at: 3.0, s: "pluck" }, { at: 4.4, s: "pop" }, { at: 4.8, s: "pop2" }, { at: 5.6, s: "whoosh", vol: 0.6 }, { at: 5.8, s: "slide", vol: 0.4 },
    ...items.flatMap((it): Cue[] => [{ at: it.t0, s: "pop" }, { at: it.t0 + 0.55, s: "click", vol: 0.5 }]),
    { at: 13.1, s: "check" }, { at: 13.6, s: "shrink", vol: 0.6 }, { at: 14.0, s: "pop" }, { at: 15.0, s: "rise", vol: 0.4 }, { at: 15.8, s: "pop2" }, { at: 16.1, s: "rise", vol: 0.4 },
    { at: 17.4, s: "whoosh", vol: 0.5 }, { at: 18.0, s: "rise", vol: 0.6 }, { at: 21.5, s: "pop" }, { at: 22.6, s: "pluck" }, { at: 26.8, s: "pluck", vol: 0.6 }, { at: 28.1, s: "pluck", vol: 0.6 },
    ...T(p, items.map((it): Cue => ({ at: it.t0 + 0.7, s: "tick" }))),
  ];
  return (
    <Stage start={118.3} p={p} cues={cues}>
      {ph1 < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - ph1})`, transformOrigin: "960px 500px" }}>
          {mlOut < 1 && (
            <div style={{ position: "absolute", inset: 0, transform: `translateX(${-900 * mlOut}px)` }}>
              <Place x={MLin.x} y={MLin.y} scale={MLin.scale}>
                <ML size={240} logo={at(4.6, 12)} />
              </Place>
              <Place x={MLin.x + 170} y={MLin.y - 150} scale={at(4.8, 11)}>
                <Shield size={100} />
              </Place>
            </div>
          )}
          {items.map((it, i) => (
            <React.Fragment key={i}>
              <Dash a={[it.x, it.y]} b={[960, 500]} p={lin(it.t0 + 0.2, it.t0 + 0.6)} gap={i < 2 ? 110 : 120} color={ORANGE} off={t * 30} />
              <Place x={it.x} y={it.y} scale={at(it.t0, 12)}>
                {it.el}
              </Place>
            </React.Fragment>
          ))}
          <Place x={webX} y={webY} scale={webS * hit}>
            <BrowserIcon size={300} />
          </Place>
          <Place x={1360 + 160} y={300} scale={slot}>
            <div style={{ width: 110, height: 110, borderRadius: 55, border: `5px dashed ${WHITE}`, boxSizing: "border-box" }} />
          </Place>
          <Place x={1130} y={340} scale={at(13.1, 10)}>
            <CheckCircle size={80} />
          </Place>
        </div>
      )}
      {/* fase 2 */}
      {t > 13.9 && (
        <>
          <Floor x0={440} x1={1480} y={BASE} p={lin(14.6, 15.1)} />
          <VBar cx={640} base={BASE} h={mpCom} w={210} fill={GREYBAR} r={mpCuo > 1 ? 0 : 16} />
          <VBar cx={640} base={BASE - mpCom} h={mpCuo} w={210} fill={grad} />
          <VBar cx={1280} base={BASE} h={mlCom} w={210} fill={GREYBAR} r={0} />
          <div style={{ transform: `scale(${bump(22.6, 0.05)})`, transformOrigin: `1280px ${BASE - mlCom}px` }}>
            <VBar cx={1280} base={BASE - mlCom} h={mlCuo} w={210} fill={grad} />
          </div>
          <Place x={MPi.x} y={MPi.y} scale={MPi.scale}>
            <CardIcon size={190} label="MP" />
          </Place>
          <Place x={MLi.x} y={MLi.y} scale={MLi.scale}>
            <ML size={190} logo={at(16.0, 12)} />
          </Place>
          {calFly > 0 && calFly < 1 && (
            <Place x={640} y={mix(120, BASE - mpCom - 40, calFly)} scale={1 - 0.5 * calFly}>
              <Calendar size={110} day={6} />
            </Place>
          )}
          <Place x={640 + 190} y={BASE - mpCom - mpCuo + 10} scale={at(21.5, 11)}>
            <Tag size={50}>19 %</Tag>
          </Place>
        </>
      )}
      {tx(p) && (
        <>
          {items.map((it, i) => (
            <Caption key={i} start={it.t0 + 0.7} until={13.5} x={it.x} y={it.y + (i < 2 ? 100 : 95)} size={30}>
              {it.label}
            </Caption>
          ))}
          <Caption start={3.6} until={5.5} x={1360} y={760} size={30}>
            La <Hi>misma confianza</Hi>
          </Caption>
          <Caption start={16.9} until={21.2} x={960} y={600} size={30}>
            Más <Hi>barato</Hi>
          </Caption>
          <Caption start={23.2} x={960} y={940} size={30}>
            Las cuotas se cobran: <Hi>≈ 19 %</Hi>
          </Caption>
          <Caption start={26.9} x={430} y={BASE - mpCom / 2} size={28}>
            Comisión
          </Caption>
          <Caption start={28.2} x={430} y={BASE - mpCom - mpCuo / 2} size={28}>
            <Hi>Cuotas</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// barras Web vs Mercado Libre (05, 06, 08 comparten el esquema)
const BASE = 880, WX = 680, MX = 1240, KB = 3.2;
const BarIcons: React.FC<{ webH: number; mlH: number; webIn: number; mlIn: number; logo: number }> = ({ webH, mlH, webIn, mlIn, logo }) => (
  <>
    <Place x={WX} y={BASE - webH - 95} scale={webIn}>
      <BrowserIcon size={150} />
    </Place>
    <Place x={MX} y={BASE - mlH - 85} scale={mlIn}>
      <ML size={140} logo={logo} />
    </Place>
  </>
);

// ============ 05 · 2:36.1 · El 4,5 % va aparte (comparación justa). Web 66 vs Mercado Libre 124: ¿más barato? ============
export const C05: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease } = useFx();
  const chipOut = ease(3.7, 4.4);
  const desk = at(6.7, 12);
  const webH = 66 * KB * lin(11.4, 12.3);
  const mlH = 124 * KB * lin(14.6, 15.8);
  const chk = at(16.8, 10) * (1 - lin(19.5, 19.8));
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 3.7, s: "whoosh", vol: 0.6 }, { at: 6.7, s: "pop" }, { at: 7.8, s: "pop2" }, { at: 9.0, s: "slide", vol: 0.4 }, { at: 9.6, s: "pop" },
    { at: 11.4, s: "rise", vol: 0.5 }, { at: 13.5, s: "pop" }, { at: 14.6, s: "rise", vol: 0.6 }, { at: 16.8, s: "check" }, { at: 19.6, s: "shrink", vol: 0.5 }, { at: 19.8, s: "pop2" },
    ...T(p, [{ at: 0.6, s: "tick" }, { at: 4.8, s: "tick" }, { at: 12.6, s: "tick" }, { at: 16.1, s: "tick" }, { at: 18.4, s: "tick" }]),
  ];
  return (
    <Stage start={156.1} p={p} cues={cues}>
      {chipOut < 1 && (
        <Place x={mix(960, 2300, chipOut)} y={480} scale={at(0.0, 12)}>
          <Pill label="+4,5 %" tone="dark" size={64} />
        </Place>
      )}
      <Place x={900} y={210} scale={desk}>
        <Desk size={170} />
      </Place>
      <Place x={1080} y={215} scale={at(7.8, 11)}>
        <Pill label="USD 356" size={40} />
      </Place>
      <Floor x0={440} x1={1480} y={BASE} p={lin(9.0, 9.5)} />
      <VBar cx={WX} base={BASE} h={webH} />
      <VBar cx={MX} base={BASE} h={mlH} fill={GREYBAR} />
      <BarIcons webH={webH} mlH={mlH} webIn={at(9.6, 12)} mlIn={at(13.5, 12)} logo={at(13.8, 12)} />
      <Place x={WX + 175} y={BASE - webH + 30} scale={at(12.0, 11)}>
        <Num v={66} p={lin(11.6, 12.3)} size={54} />
      </Place>
      <Place x={MX + 180} y={BASE - mlH + 30} scale={at(15.4, 11)}>
        <Num v={124} p={lin(15.0, 15.8)} size={54} />
      </Place>
      <Place x={WX - 120} y={BASE - webH - 170} scale={chk}>
        <CheckCircle size={80} />
      </Place>
      <Place x={WX - 120} y={BASE - webH - 170} scale={at(19.8, 11)}>
        <Q size={86} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={0.6} until={3.6} x={960} y={590} size={30}>
            Ingresos brutos
          </Caption>
          <Caption start={4.8} until={6.4} x={960} y={540} size={32}>
            Para que la comparación sea <Hi>justa</Hi>
          </Caption>
          <Caption start={12.6} x={WX} y={BASE + 50} size={30}>
            <Hi>Web</Hi>
          </Caption>
          <Caption start={16.1} x={MX} y={BASE + 50} size={30}>
            Mercado Libre
          </Caption>
          <Caption start={18.4} x={960} y={560} size={32}>
            ¿Más <Hi>barato</Hi>?
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 06 · 2:56.9 · El envío: en ML está incluido, en la web no. Lo paga el cliente (pierdo ventas) o yo (lo justo) ============
export const C06: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, focus, head, no, yes, shake } = useFx();
  const barsIn = lin(0.0, 0.5);
  const grpOut = ease(5.8, 6.4);
  const grpBack = ease(12.2, 12.8);
  const grp = t < 9 ? 1 - grpOut : grpBack;
  const webH0 = 66 * KB * barsIn, mlH = 124 * KB * barsIn;
  // envío que se suma a la web: entra, oscila ("depende de la zona") y crece cuando se achica la diferencia
  const envIn = lin(13.2, 13.9);
  const wob = t > 13.9 && t < 17.3 ? Math.sin((t - 13.9) * 5) * 22 * (1 - lin(16.6, 17.3)) : 0;
  const env = (60 * envIn + wob + 60 * lin(18.6, 20.7)) * (t > 13.1 ? 1 : 0);
  const webTop = BASE - webH0 - env;
  const truckFly = lin(12.8, 13.3);
  const C = focus(6.9, 7.5, [560, 620], 1, 1.3, [960, 620]);
  const Y = focus(9.3, 9.9, [1360, 620], 1, 1.3, [960, 620]);
  const optOut = ease(12.0, 12.5);
  const cH = head([[6.9, 0], [7.6, 0.3], [8.4, 0.3, 0, -10]], { look: no(8.6, 0.9, 0.4) });
  const yH = head([[9.3, 0], [10.0, -0.3]], { nod: yes(10.4, 0.8, 24) });
  const brk = lin(18.0, 18.4);
  const cues: Cue[] = [
    { at: 0.0, s: "rise", vol: 0.4 }, { at: 2.4, s: "pop" }, { at: 3.0, s: "check" }, { at: 4.6, s: "pluck" }, { at: 5.8, s: "shrink", vol: 0.5 },
    { at: 6.9, s: "pop" }, { at: 7.9, s: "pop2" }, { at: 8.5, s: "error", vol: 0.5 }, { at: 9.3, s: "pop" }, { at: 9.7, s: "pop2" }, { at: 10.4, s: "check" },
    { at: 12.0, s: "shrink", vol: 0.5 }, { at: 12.4, s: "expand", vol: 0.4 }, { at: 12.8, s: "whoosh", vol: 0.6 }, { at: 13.3, s: "pop" }, { at: 18.0, s: "pluck" }, { at: 18.6, s: "rise", vol: 0.5 }, { at: 20.7, s: "pop2" },
    ...T(p, [{ at: 3.4, s: "tick" }, { at: 8.9, s: "tick" }, { at: 10.6, s: "tick" }, { at: 20.9, s: "tick" }]),
  ];
  return (
    <Stage start={176.9} p={p} cues={cues}>
      {grp > 0.001 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${grp})`, transformOrigin: "960px 700px" }}>
          <Floor x0={440} x1={1480} y={BASE} p={1} />
          <VBar cx={WX} base={BASE} h={webH0} r={env > 1 ? 0 : 16} />
          {env > 0.5 && (
            <div style={{ position: "absolute", left: WX - 100, top: webTop, width: 200, height: env, borderRadius: "16px 16px 0 0", background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              {env > 40 && <Truck size={Math.min(env * 1.1, 100)} />}
            </div>
          )}
          <VBar cx={MX} base={BASE} h={mlH} fill={GREYBAR} />
          <BarIcons webH={webH0 + env} mlH={mlH} webIn={barsIn} mlIn={barsIn} logo={barsIn} />
          {/* el envío ya está dentro de lo que se queda Mercado Libre */}
          <Place x={MX} y={BASE - mlH + 75} scale={at(2.4, 11)}>
            <Truck size={110} />
          </Place>
          <Place x={MX + 85} y={BASE - mlH + 45} scale={at(3.0, 10)}>
            <CheckCircle size={52} />
          </Place>
          {/* en la web, el lugar del envío está vacío */}
          <Place x={WX + 190} y={BASE - webH0 + 20} scale={at(4.6, 11) * (1 - lin(12.9, 13.2))}>
            <div style={{ width: 120, height: 90, borderRadius: 18, border: `5px dashed ${WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontWeight: W.semibold, fontSize: 52, color: WHITE }}>?</div>
          </Place>
          {truckFly > 0 && truckFly < 1 && (
            <Place x={mix(960, WX, truckFly)} y={mix(-80, webTop - 10, truckFly)} scale={1 - 0.3 * truckFly}>
              <Truck size={110} />
            </Place>
          )}
          {/* la diferencia que se achica */}
          {brk > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={`M${MX - 120} ${BASE - mlH} H960 V${webTop} H${WX + 120}`} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeDasharray="14 12" opacity={brk} />
            </svg>
          )}
        </div>
      )}
      {/* dos opciones */}
      {t > 6.5 && optOut < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - optOut})`, transformOrigin: "960px 600px" }}>
          <Place x={C.x} y={C.y} scale={C.scale}>
            <Person size={300} tone="orange" {...cH} />
          </Place>
          <Place x={560} y={340} scale={at(7.9, 11)}>
            <Truck size={130} />
          </Place>
          <Place x={720} y={420} scale={at(8.5, 11)}>
            <Down size={100} />
          </Place>
          <Place x={Y.x} y={Y.y} scale={Y.scale}>
            <Person size={300} {...yH} />
          </Place>
          <Place x={1360} y={340} scale={at(9.7, 11)}>
            <Truck size={130} />
          </Place>
          <Place x={1520} y={360} scale={at(10.4, 10)}>
            <CheckCircle size={80} />
          </Place>
        </div>
      )}
      {tx(p) && (
        <>
          <Caption start={0.6} until={5.7} x={WX} y={BASE + 50} size={30}>
            <Hi>Web</Hi>
          </Caption>
          <Caption start={0.6} until={5.7} x={MX} y={BASE + 50} size={30}>
            Mercado Libre
          </Caption>
          <Caption start={3.4} until={5.7} x={MX} y={BASE - mlH - 230} size={30}>
            Envío <Hi>incluido</Hi>
          </Caption>
          <Caption start={8.9} until={11.9} x={560} y={830} size={30}>
            Paga el cliente: <span style={{ color: RED, fontWeight: W.bold }}>pierdo ventas</span>
          </Caption>
          <Caption start={10.6} until={11.9} x={1360} y={830} size={30}>
            Lo pago yo: <Hi>lo justo</Hi>
          </Caption>
          <Caption start={13.4} x={WX} y={BASE + 50} size={30}>
            <Hi>Web</Hi> + envío
          </Caption>
          <Caption start={13.4} x={MX} y={BASE + 50} size={30}>
            Mercado Libre
          </Caption>
          <Caption start={20.9} x={960} y={300} size={32}>
            La diferencia se <Hi>achica</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 07 · 3:18.0 · Falta la publicidad: ML pone el megáfono y lleva gente a los vendedores; tu web necesita el suyo ============
export const C07: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, focus, head, bump, yes } = useFx();
  // fase 1
  const M1 = focus(1.2, 3.0, [560, 480], 1, 1.4);
  const web1 = at(3.0, 12);
  const walk = lin(3.8, 5.4);
  const out1 = ease(8.0, 8.6);
  // fase 2
  const S = focus(8.6, 99, [960, 560], 1, 1.3, [960, 560]);
  const meg2 = at(9.0, 12);
  const out2 = ease(24.2, 24.8);
  const sellers = [360, 560, 760];
  // fase 3
  const W3 = focus(24.8, 25.4, [1300, 540], 1, 1.3, [960, 540]);
  const meg3 = at(27.8, 12);
  const coinsIn = (t0: number, n: number, x: number, y: number) =>
    Array.from({ length: n }, (_, i) => {
      const k = lin(t0 + i * 0.25, t0 + i * 0.25 + 0.5);
      return k > 0 && k < 1 ? (
        <Place key={`${t0}-${i}`} x={x + (i % 2 ? 20 : -20)} y={mix(y - 330, y - 10, k)} scale={1 - 0.4 * k}>
          <Coin size={56} />
        </Place>
      ) : null;
    });
  const waves = (x: number, y: number, t0: number, until: number) =>
    t > t0 && t < until ? (
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {[0, 1, 2].map((i) => {
          const ph = ((t - t0) * 0.9 + i / 3) % 1;
          const r = 40 + ph * 140;
          return <path key={i} d={`M${x + r * 0.5} ${y - r * 0.8} Q${x + r * 1.05} ${y} ${x + r * 0.5} ${y + r * 0.8}`} fill="none" stroke={ORANGE} strokeWidth={8 * (1 - ph) + 2} strokeLinecap="round" opacity={1 - ph} />;
        })}
      </svg>
    ) : null;
  const sH = (i: number) => head([[15.0, -0.6], [17.0 + i * 0.3, -0.3]], { nod: yes(16.0 + i * 0.6, 0.7, 20) + yes(22.0 + i * 0.5, 0.7, 20) });
  const cues: Cue[] = [
    { at: 1.2, s: "pop" }, { at: 3.0, s: "whoosh", vol: 0.5 }, { at: 3.2, s: "pop2" }, { at: 3.8, s: "slide", vol: 0.4 }, { at: 5.4, s: "check" },
    ...[0, 1, 2, 3].map((i): Cue => ({ at: 6.6 + i * 0.25, s: i % 2 ? "coin2" : "coin", vol: 0.6 })),
    { at: 8.0, s: "shrink", vol: 0.5 }, { at: 8.6, s: "pop" }, { at: 9.0, s: "pop2" },
    ...[0, 1, 2, 3, 4, 5].map((i): Cue => ({ at: 10.1 + i * 0.25, s: i % 2 ? "coin2" : "coin", vol: 0.5 })),
    { at: 12.6, s: "whoosh", vol: 0.5 }, { at: 15.0, s: "pop" },
    ...[0, 1, 2, 3, 4, 5].map((i): Cue => ({ at: 15.6 + i * 1.2, s: "coin", vol: 0.45 })),
    { at: 24.2, s: "shrink", vol: 0.5 }, { at: 24.8, s: "pop" }, { at: 26.2, s: "slide", vol: 0.4 }, { at: 27.8, s: "pop2" },
    ...[0, 1, 2, 3].map((i): Cue => ({ at: 28.9 + i * 0.25, s: i % 2 ? "coin2" : "coin", vol: 0.6 })),
    ...T(p, [{ at: 3.9, s: "tick" }, { at: 7.4, s: "tick" }, { at: 12.0, s: "tick" }, { at: 29.6, s: "tick" }]),
  ];
  return (
    <Stage start={198.0} p={p} cues={cues}>
      {out1 < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out1})`, transformOrigin: "960px 540px" }}>
          {coinsIn(6.6, 4, 560, 470)}
          <Place x={M1.x} y={M1.y} scale={M1.scale * bump(6.9, 0.06) * bump(7.4, 0.06)}>
            <Megaphone size={240} />
          </Place>
          <Place x={1360} y={500} scale={web1}>
            <BrowserIcon size={290} />
          </Place>
          <Place x={mix(820, 1120, walk)} y={700} scale={at(3.6, 12)}>
            <Person size={220} look={0.6} />
          </Place>
          <Place x={1500} y={340} scale={at(5.4, 10)}>
            <CheckCircle size={70} />
          </Place>
        </div>
      )}
      {t > 8.5 && out2 < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out2})`, transformOrigin: "960px 540px" }}>
          {waves(640, 330, 9.4, 24.2)}
          {coinsIn(10.1, 6, 480, 320)}
          <Place x={480} y={330} scale={meg2}>
            <Megaphone size={230} />
          </Place>
          {/* gente que entra a la plataforma (desde la izquierda) */}
          {Array.from({ length: 7 }, (_, i) => {
            const k = lin(12.6 + i * 0.35, 13.8 + i * 0.35);
            const loop = t > 17.7 ? lin(17.7 + i * 0.5, 18.9 + i * 0.5) : 0;
            const kk = loop > 0 ? loop : k;
            return kk > 0 && kk < 1 ? (
              <Place key={i} x={mix(-60, 900, kk)} y={720 - (i % 2) * 40} scale={kk > 0.8 ? (1 - kk) * 5 : 1}>
                <Person size={130} tone="orange" look={0.6} />
              </Place>
            ) : null;
          })}
          <Place x={S.x} y={S.y} scale={S.scale * bump(13.4, 0.05) * bump(14.6, 0.05)}>
            <ML size={260} logo={at(8.9, 12)} />
          </Place>
          {/* ventas que salen hacia los vendedores */}
          {sellers.map((y, i) =>
            [0, 1].map((r) => {
              const t0 = 15.6 + i * 1.2 + r * 3.6;
              const k = lin(t0, t0 + 0.6);
              return k > 0 && k < 1 ? (
                <Place key={`${i}-${r}`} x={mix(1060, 1440, k)} y={mix(560, y, k)} scale={0.9}>
                  <Coin size={48} />
                </Place>
              ) : null;
            }),
          )}
          {sellers.map((y, i) => (
            <Place key={i} x={1530} y={y} scale={at(15.0 + i * 0.15, 12)}>
              <Person size={170} {...sH(i)} />
            </Place>
          ))}
        </div>
      )}
      {t > 24.7 && (
        <>
          {waves(780, 450, 28.2, 99)}
          {coinsIn(28.9, 4, 620, 450)}
          <Place x={620} y={460} scale={meg3}>
            <Megaphone size={230} />
          </Place>
          {Array.from({ length: 4 }, (_, i) => {
            const k = lin(26.2 + i * 0.4, 27.4 + i * 0.4);
            return k > 0 && k < 1 ? (
              <Place key={i} x={mix(-60, 1200, k)} y={760} scale={k > 0.85 ? (1 - k) * 6.6 : 1}>
                <Person size={130} tone="orange" look={0.6} />
              </Place>
            ) : null;
          })}
          <Place x={W3.x} y={W3.y} scale={W3.scale}>
            <BrowserIcon size={300} />
          </Place>
        </>
      )}
      {tx(p) && (
        <>
          <Caption start={3.9} until={7.0} x={560} y={660} size={32}>
            <Hi>Publicidad</Hi>
          </Caption>
          <Caption start={7.4} until={8.0} x={560} y={660} size={32}>
            Cuesta <Hi>plata</Hi>
          </Caption>
          <Caption start={12.0} until={24.1} x={960} y={930} size={32}>
            Mercado Libre <Hi>invierte en publicidad</Hi>
          </Caption>
          <Caption start={29.6} x={960} y={930} size={32}>
            Vos también tenés que <Hi>invertir</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 08 · 3:47.5 · Mercado Pago + envío + publicidad (CAC) = lo mismo que ML o más. La comisión no es el problema ============
export const C08: React.FC<TxProps> = (p) => {
  const { at, lin, ease, t, focus, bump, shake } = useFx();
  const K = 3.0;
  const mlH = 124 * K * lin(0.0, 0.5);
  const mp = 66 * K * lin(1.2, 1.9);
  const env = 30 * K * lin(4.4, 5.0);
  const cac = (40 * lin(6.6, 9.7) + 7 * lin(16.2, 16.9)) * K;
  const out = ease(17.8, 18.4);
  const eqLine = lin(13.6, 14.3);
  const tag = focus(20.9, 99, [960, 470], 1, 1.3, [960, 470]);
  const shrink = ease(24.0, 24.6);
  const seg = (y0: number, h: number, fill: string, icon: React.ReactNode, top: boolean) =>
    h > 0.5 ? (
      <div style={{ position: "absolute", left: WX - 100, top: y0 - h, width: 200, height: h, background: fill, borderRadius: top ? "16px 16px 0 0" : 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>{h > 50 && icon}</div>
    ) : null;
  const cues: Cue[] = [
    { at: 0.0, s: "rise", vol: 0.4 }, { at: 1.2, s: "expand", vol: 0.5 }, { at: 4.4, s: "expand", vol: 0.5 }, { at: 6.6, s: "rise", vol: 0.5 }, { at: 13.6, s: "slide", vol: 0.4 }, { at: 14.6, s: "pluck" }, { at: 16.2, s: "rise", vol: 0.5 },
    { at: 17.8, s: "shrink", vol: 0.5 }, { at: 20.9, s: "pop" }, { at: 21.5, s: "pop2" }, { at: 22.2, s: "error", vol: 0.6 }, { at: 24.0, s: "shrink", vol: 0.4 },
    { at: 24.6, s: "pop" }, { at: 25.0, s: "pop" }, { at: 25.4, s: "pop" },
    ...T(p, [{ at: 0.6, s: "tick" }, { at: 12.6, s: "tick" }, { at: 17.2, s: "tick" }, { at: 22.9, s: "tick" }, { at: 26.4, s: "tick" }]),
  ];
  return (
    <Stage start={227.5} p={p} cues={cues}>
      {out < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out})`, transformOrigin: "960px 700px" }}>
          <Floor x0={440} x1={1480} y={BASE} p={1} />
          {seg(BASE, mp, grad, <CardIcon size={110} label="MP" />, env < 0.5)}
          {seg(BASE - mp, env, WHITE, <Truck size={90} />, cac < 0.5)}
          {seg(BASE - mp - env, cac, "#FFB24D", <Megaphone size={90} />, true)}
          <VBar cx={MX} base={BASE} h={mlH} fill={GREYBAR} />
          <BarIcons webH={mp + env + cac} mlH={mlH} webIn={at(0.6, 12)} mlIn={lin(0, 0.4)} logo={lin(0, 0.4)} />
          {eqLine > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={`M${MX + 110} ${BASE - 124 * K} H${MX + 110 - (MX - WX + 240) * eqLine}`} fill="none" stroke={WHITE} strokeWidth={5} strokeDasharray="16 12" strokeLinecap="round" />
            </svg>
          )}
          <Place x={960} y={BASE - 124 * K - 50} scale={at(14.6, 11)}>
            <Pill label="=" size={44} />
          </Place>
        </div>
      )}
      {t > 20.5 && (
        <>
          <Place x={tag.x} y={tag.y - 40 * shrink} scale={tag.scale * (1 - 0.35 * shrink)}>
            <div style={{ transform: `translateX(${shake(22.2, 0.5, 8)}px)` }}>
              <PercentTag size={230} />
            </div>
          </Place>
          <Place x={1110} y={330} scale={at(21.5, 11) * (1 - lin(22.0, 22.3))}>
            <Q size={90} />
          </Place>
          <Place x={960} y={470 - 40 * shrink} scale={at(22.2, 10)}>
            <RedX size={140} />
          </Place>
          {[
            { x: 600, t0: 24.6, el: <Truck size={130} /> },
            { x: 960, t0: 25.0, el: <Megaphone size={130} /> },
            { x: 1320, t0: 25.4, el: <CardIcon size={150} label="MP" /> },
          ].map((it, i) => (
            <Place key={i} x={it.x} y={720} scale={at(it.t0, 12)}>
              {it.el}
            </Place>
          ))}
        </>
      )}
      {tx(p) && (
        <>
          <Caption start={0.6} until={17.7} x={WX} y={BASE + 50} size={30}>
            <Hi>Web</Hi>
          </Caption>
          <Caption start={0.6} until={17.7} x={MX} y={BASE + 50} size={30}>
            Mercado Libre
          </Caption>
          <Caption start={12.6} until={17.7} x={330} y={BASE - mp - env - 60} size={28}>
            Costo de adquisición
            <br />
            de <Hi>cliente</Hi>
          </Caption>
          <Caption start={17.2} until={17.7} x={960} y={250} size={32}>
            Lo mismo <Hi>o más</Hi>
          </Caption>
          <Caption start={22.9} until={24.3} x={960} y={660} size={32}>
            <span style={{ color: RED, fontWeight: W.bold }}>No</span> es el problema
          </Caption>
          <Caption start={26.4} x={960} y={880} size={32}>
            Todo lo que se paga <Hi>por fuera</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 09 · 4:14.3 · Son tres problemas. 1: el cliente no es tuyo. Más barato venderle al que ya te compró ============
export const C09: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, focus, head, bump } = useFx();
  const q = focus(0.8, 99, [960, 500], 1, 1.3, [960, 500]);
  const qOut = lin(3.3, 3.6);
  const cards = [560, 960, 1360];
  const pick = ease(4.8, 5.6);
  const others = ease(4.9, 5.5);
  const c1Out = ease(7.3, 7.9);
  const L = focus(11.2, 11.8, [560, 660], 1, 1.3, [960, 660]);
  const R = focus(12.8, 13.4, [1360, 660], 1, 1.3, [960, 660]);
  const lH = head([[11.2, 0], [12.0, 0.5], [13.6, 0.6, 0, 6]]);
  const rH = head([[12.8, 0], [13.6, -0.5, 0, -8]]);
  const cues: Cue[] = [
    { at: 0.8, s: "pop" }, { at: 3.3, s: "shrink", vol: 0.5 },
    ...cards.map((_, i): Cue => ({ at: 3.6 + i * 0.15, s: "pop", vol: 0.8 })),
    { at: 4.6, s: "click", vol: 0.6 }, { at: 4.9, s: "whoosh", vol: 0.5 }, { at: 7.3, s: "shrink", vol: 0.5 },
    { at: 11.2, s: "pop" }, { at: 12.2, s: "pop2" }, { at: 12.4, s: "coin", vol: 0.6 }, { at: 12.8, s: "pop" }, { at: 13.8, s: "pop2" },
    ...[0, 1, 2, 3].map((i): Cue => ({ at: 14.0 + i * 0.15, s: "coin", vol: 0.5 })), { at: 15.0, s: "pop" },
    ...T(p, [{ at: 6.0, s: "tick" }, { at: 12.6, s: "tick" }, { at: 14.4, s: "tick" }]),
  ];
  return (
    <Stage start={254.3} p={p} cues={cues}>
      <Place x={q.x} y={q.y} scale={q.scale * (1 - qOut)}>
        <GlyphBadge size={200} glyph="?" />
      </Place>
      {c1Out < 1 &&
        cards.map((x, i) => {
          const sel = i === 0;
          const cx = sel ? mix(x, 960, pick) : x;
          const cy = sel ? mix(500, 470, pick) : mix(500, 1400, others);
          const s = at(3.6 + i * 0.15, 12) * (sel ? mix(1, 1.3, pick) * (1 - c1Out) : 1);
          return (
            <Place key={i} x={cx} y={cy} scale={s}>
              <div style={{ width: 240, height: 300, borderRadius: 28, background: sel && pick > 0.01 ? grad : "#1A1A1A", border: `5px solid ${WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontWeight: W.semibold, fontSize: 130, color: WHITE }}>{i + 1}</div>
            </Place>
          );
        })}
      {/* ya te compró vs no te conoce */}
      <Place x={L.x} y={L.y} scale={L.scale}>
        <Person size={320} tone="orange" {...lH} />
      </Place>
      <Place x={560} y={390} scale={at(12.2, 11)}>
        <Heart size={100} />
      </Place>
      <Place x={720} y={430} scale={at(12.4, 11)}>
        <Coin size={60} />
      </Place>
      <Place x={R.x} y={R.y} scale={R.scale}>
        <Person size={320} {...rH} />
      </Place>
      <Place x={1360} y={390} scale={at(13.8, 11)}>
        <Q size={100} />
      </Place>
      {[0, 1, 2, 3].map((i) => (
        <Place key={i} x={1540} y={560 - i * 38} scale={at(14.0 + i * 0.15, 12)}>
          <Coin size={60} />
        </Place>
      ))}
      <Place x={330} y={760} scale={at(15.0, 12) * bump(15.6, 0.05)}>
        <Desk size={130} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={6.0} until={7.3} x={960} y={760} size={34}>
            El cliente <Hi>no es tuyo</Hi>
          </Caption>
          <Caption start={12.6} x={560} y={880} size={30}>
            Ya te compró: <Hi>más barato</Hi>
          </Caption>
          <Caption start={14.4} x={1360} y={880} size={30}>
            No te conoce
          </Caption>
        </>
      )}
    </Stage>
  );
};
