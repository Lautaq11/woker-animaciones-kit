import React from "react";
import { Caption, Hi, ORANGE, Person, Place, RED, WHITE, W, fontFamily } from "../kit/style";
import { ChatBubble, CheckCircle, Coin, MoneyBag, RedX, TimerRing } from "../kit/icons";
import { Calendar, Container, Desk, Megaphone, Padlock, Teddy, WarnFlag } from "../kit/icons2";
import type { Cue } from "../kit/sfx";
import { BoxIcon, BrowserIcon, PercentTag } from "../kit/tx";
import type { TxProps } from "../kit/types";
import { BASE18, K18 } from "./ClipsB";
import { Burst, Casa, Dash, Down, Fence, Floor, Gone, Heart, LedBulb, ML, MLLogo, Magnifier, Num, PauseIcon, PhoneCase, Pill, Q, Shield, Shirt, Stage, T, Tag, Tree, Up, VBar, crowdPos, grad, tx, useFx } from "./common";
import { Envelope } from "../kit/tx";
import { PhoneIcon } from "./common";

const GREYBAR = "#BDBDBD";
const Card: React.FC<{ children: React.ReactNode; lit?: boolean }> = ({ children, lit }) => (
  <div style={{ width: 260, height: 260, borderRadius: 32, background: lit ? grad : "#1A1A1A", border: `5px solid ${WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
);

// ============ 19 · 8:55.2 · Web USD 18.000, casi ×5: los anuncios generan deseo en mucha más gente que la que busca ============
export const C19: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, bump } = useFx();
  const mlH = 3750 * K18 * lin(0.0, 0.4);
  const webH = 18000 * K18 * lin(0.0, 0.9);
  const out = ease(2.5, 3.1);
  const meg = ease(2.6, 3.3);
  const crowd = crowdPos(20, 5, 1180, 560, 110, 120);
  const cues: Cue[] = [
    { at: 0.0, s: "rise", vol: 0.6 }, { at: 0.9, s: "pop" }, { at: 1.1, s: "pop2" }, { at: 2.5, s: "shrink", vol: 0.5 }, { at: 2.6, s: "whoosh", vol: 0.4 },
    ...Array.from({ length: 8 }, (_, i): Cue => ({ at: 3.3 + i * 0.12, s: "pluck", vol: 0.5 })), { at: 5.0, s: "pop" },
    ...T(p, [{ at: 1.3, s: "tick" }, { at: 4.4, s: "tick" }, { at: 6.0, s: "tick" }]),
  ];
  return (
    <Stage start={535.2} p={p} cues={cues}>
      {out < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out})`, transformOrigin: "960px 700px" }}>
          <Floor x0={560} x1={1360} y={BASE18} p={1} />
          <VBar cx={760} base={BASE18} h={mlH} fill={GREYBAR} />
          <VBar cx={1160} base={BASE18} h={webH} />
          <Place x={760} y={BASE18 - mlH - 80} scale={lin(0, 0.3)}>
            <ML size={130} logo={lin(0, 0.3)} />
          </Place>
          <Place x={1160} y={BASE18 - webH - 85} scale={lin(0, 0.3)}>
            <BrowserIcon size={150} />
          </Place>
          <Place x={1160 + 190} y={BASE18 - webH + 40} scale={at(0.6, 11)}>
            <Num v={18000} p={lin(0.2, 0.9)} pre="USD " size={44} />
          </Place>
          <Place x={960} y={600} scale={at(0.9, 11) * bump(1.3, 0.1)}>
            <Pill label="×5" size={56} />
          </Place>
        </div>
      )}
      {/* los anuncios generan deseo en muchas más personas */}
      <Place x={mix(1440, 440, meg)} y={mix(640, 420, meg)} scale={at(1.1, 12)}>
        <Megaphone size={200} />
      </Place>
      {t > 3.0 &&
        crowd.map(([x, y], i) => (
          <React.Fragment key={i}>
            <Place x={x} y={y} scale={at(3.3 + i * 0.05, 12)}>
              <Person size={110} tone="orange" look={-0.5} />
            </Place>
            {i % 3 === 0 && (
              <Place x={x + 30} y={y - 70} scale={at(3.8 + i * 0.05, 11)}>
                <Heart size={40} />
              </Place>
            )}
          </React.Fragment>
        ))}
      {[380, 460, 540].map((x, i) => (
        <Place key={i} x={x} y={740} scale={at(5.0 + i * 0.12, 12)}>
          <Person size={110} look={0.3} />
        </Place>
      ))}
      <Place x={580} y={660} scale={at(5.4, 11)}>
        <Magnifier size={70} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={1.3} until={2.5} x={960} y={BASE18 + 50} size={30}>
            Casi <Hi>5 veces más</Hi>
          </Caption>
          <Caption start={4.4} x={1180} y={880} size={30}>
            Generan <Hi>deseo</Hi>
          </Caption>
          <Caption start={6.0} x={460} y={880} size={30}>
            Los que buscan
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 20 · 9:02.9 · Llegaba el Día del Niño: todo el capital a juguetes ============
export const C20: React.FC<TxProps> = (p) => {
  const { at, lin, mix, t, focus, bump } = useFx();
  const cal = focus(0.9, 1.6, [480, 500], 1, 1.3, [960, 500]);
  const bag = focus(2.1, 99, [960, 520], 1, 1.25, [960, 520]);
  const ring = [<BoxIcon key="b" size={110} lit={1} />, <Shirt key="s" size={110} />, <LedBulb key="l" size={110} />, <Desk key="d" size={120} color={WHITE} />, <PhoneCase key="p" size={110} />];
  const toys = [380, 560, 740];
  const cues: Cue[] = [
    { at: 0.9, s: "pop" }, { at: 1.6, s: "whoosh", vol: 0.5 }, { at: 1.4, s: "pop2" }, { at: 2.1, s: "pop" }, { at: 2.4, s: "coin", vol: 0.5 },
    ...ring.map((_, i): Cue => ({ at: 3.7 + i * 0.18, s: "pluck" })), { at: 5.6, s: "shrink", vol: 0.5 },
    ...toys.map((_, i): Cue => ({ at: 6.1 + i * 0.15, s: "pop", vol: 0.8 })), ...[0, 1, 2, 3].map((i): Cue => ({ at: 6.5 + i * 0.2, s: "coin", vol: 0.5 })),
    ...T(p, [{ at: 2.0, s: "tick" }, { at: 3.0, s: "tick" }, { at: 7.4, s: "tick" }]),
  ];
  return (
    <Stage start={542.9} p={p} cues={cues}>
      <Place x={cal.x} y={cal.y} scale={cal.scale}>
        <Calendar size={210} day={9} />
      </Place>
      <Place x={cal.x + 110} y={cal.y - 110} scale={at(1.4, 11)}>
        <Teddy size={90} />
      </Place>
      {ring.map((el, i) => {
        const a = -Math.PI / 2 + (i / ring.length) * Math.PI * 2;
        return (
          <Place key={i} x={960 + Math.cos(a) * 230} y={520 + Math.sin(a) * 200} scale={at(3.7 + i * 0.18, 12) * (1 - lin(5.6 + i * 0.06, 6.0 + i * 0.06))}>
            {el}
          </Place>
        );
      })}
      {[0, 1, 2, 3].map((i) => {
        const k = lin(6.5 + i * 0.2, 7.0 + i * 0.2);
        return k > 0 && k < 1 ? (
          <Place key={i} x={mix(1040, 1420, k)} y={mix(480, toys[i % 3], k) - Math.sin(Math.PI * k) * 60} scale={0.9}>
            <Coin size={50} />
          </Place>
        ) : null;
      })}
      <Place x={bag.x} y={bag.y} scale={bag.scale * bump(6.5, 0.05)}>
        <MoneyBag size={230} />
      </Place>
      {toys.map((y, i) => (
        <Place key={i} x={1460} y={y} scale={at(6.1 + i * 0.15, 12) * (t > 7.0 ? bump(7.0 + i * 0.2, 0.1) : 1)}>
          <Teddy size={150} />
        </Place>
      ))}
      {tx(p) && (
        <>
          <Caption start={2.0} x={480} y={680} size={30}>
            Día del <Hi>Niño</Hi>
          </Caption>
          <Caption start={3.0} until={5.6} x={960} y={790} size={30}>
            <Hi>Capital</Hi> para mercadería
          </Caption>
          <Caption start={7.4} x={1460} y={880} size={30}>
            Todo en <Hi>juguetes</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 21 · 9:11.8 · El riesgo: si no se vendían, hasta Navidad, y me faltaba plata para otros productos ============
export const C21: React.FC<TxProps> = (p) => {
  const { at, lin, ease, t, shake } = useFx();
  const toys = crowdPos(6, 3, 960, 580, 130, 130);
  const flag = at(0.6, 11) * (1 - lin(3.6, 3.9));
  const arc = lin(3.8, 4.6);
  const stuck = lin(4.4, 5.0);
  const out = ease(5.3, 5.8);
  const cues: Cue[] = [
    ...toys.map((_, i): Cue => ({ at: i * 0.05, s: "pluck", vol: 0.5 })), { at: 0.6, s: "error", vol: 0.5 }, { at: 1.9, s: "pop" }, { at: 2.6, s: "error", vol: 0.4 },
    { at: 3.8, s: "whoosh", vol: 0.5 }, { at: 4.4, s: "pop" }, { at: 5.3, s: "shrink", vol: 0.5 }, { at: 5.8, s: "pop" }, { at: 6.0, s: "error", vol: 0.4 },
    ...[0, 1, 2].map((i): Cue => ({ at: 7.4 + i * 0.2, s: "pop2", vol: 0.7 })), { at: 8.6, s: "pluck" },
    ...T(p, [{ at: 1.1, s: "tick" }, { at: 2.5, s: "tick" }, { at: 4.9, s: "tick" }, { at: 6.6, s: "tick" }, { at: 8.9, s: "tick" }]),
  ];
  return (
    <Stage start={551.8} p={p} cues={cues}>
      {toys.map(([x, y], i) => (
        <Place key={i} x={x} y={y} scale={at(i * 0.05, 12)}>
          <Gone g={stuck * 0.5}>
            <Teddy size={120} />
          </Gone>
        </Place>
      ))}
      <Place x={960} y={330} scale={flag}>
        <WarnFlag size={120} />
      </Place>
      {out < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out})`, transformOrigin: "960px 520px" }}>
          <Place x={440} y={540} scale={at(1.9, 12)}>
            <Calendar size={190} day={9} />
          </Place>
          <Place x={440} y={540} scale={at(2.6, 10)}>
            <RedX size={110} />
          </Place>
          {arc > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d="M520 400 Q960 200 1400 400" fill="none" stroke={WHITE} strokeWidth={6} strokeDasharray={`${1100 * arc} 9999`} strokeLinecap="round" />
            </svg>
          )}
          <Place x={1480} y={540} scale={at(4.4, 12)}>
            <Calendar size={190} day={12} />
          </Place>
          <Place x={1580} y={430} scale={at(4.6, 11)}>
            <Tree size={100} />
          </Place>
        </div>
      )}
      {t > 5.7 && (
        <>
          <Place x={440} y={560} scale={at(5.8, 12)}>
            <div style={{ transform: `translateX(${shake(6.0, 0.7, 8)}px)` }}>
              <Gone g={0.4}>
                <MoneyBag size={200} />
              </Gone>
            </div>
          </Place>
          {[1380, 1500, 1620].map((x, i) => (
            <React.Fragment key={i}>
              <Place x={x} y={560} scale={at(7.4 + i * 0.2, 12)}>
                <Gone g={0.5}>
                  <BoxIcon size={110} />
                </Gone>
              </Place>
            </React.Fragment>
          ))}
          <Place x={1500} y={420} scale={at(8.6, 11)}>
            <Q size={80} />
          </Place>
        </>
      )}
      {tx(p) && (
        <>
          <Caption start={1.1} until={3.6} x={960} y={250} size={32}>
            El <Hi>riesgo</Hi>
          </Caption>
          <Caption start={2.5} until={5.3} x={440} y={700} size={30}>
            Día del Niño
          </Caption>
          <Caption start={4.9} until={5.3} x={1480} y={700} size={30}>
            <Hi>Navidad</Hi>
          </Caption>
          <Caption start={6.6} x={440} y={720} size={30}>
            Me falta <span style={{ color: RED, fontWeight: W.bold }}>plata</span>
          </Caption>
          <Caption start={8.9} x={1500} y={720} size={30}>
            Otros productos
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 22 · 9:21.5 · Las ventas crecen y… ¡pum! Mercado Libre me suspende la cuenta ============
export const C22: React.FC<TxProps> = (p) => {
  const { at, lin, t, head, no, shake } = useFx();
  const X0 = 600, X1 = 1300, Y0 = 760, YT = 330;
  const draw = lin(3.5, 7.3);
  const fall = lin(7.4, 7.9);
  const pts: string[] = [];
  const N = 60;
  for (let i = 0; i <= N * draw; i++) {
    const u = i / N;
    const y = Y0 - 20 - (Y0 - YT) * Math.pow(u, 1.8) + Math.sin(u * 22) * 10 * u;
    pts.push(`${(X0 + (X1 - X0) * u).toFixed(1)},${y.toFixed(1)}`);
  }
  const tipY = YT + 10;
  const yH = head([[0, 0.5], [3.2, 0.3, 0, -6], [5.2, 0.6, -8], [7.5, 0.6, 0, 10], [10.2, 0, 12, 0]], { look: no(10.4, 1.0, 0.45) });
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 0.2, s: "pop2" }, { at: 3.0, s: "pop" }, { at: 3.5, s: "rise", vol: 0.6 }, { at: 7.4, s: "whip", vol: 0.8 }, { at: 7.45, s: "error", vol: 0.6 },
    { at: 8.6, s: "shrink", vol: 0.5 }, { at: 9.0, s: "click" }, { at: 11.7, s: "pop2" },
    ...T(p, [{ at: 6.2, s: "tick" }, { at: 9.5, s: "tick" }]),
  ];
  return (
    <Stage start={561.5} p={p} cues={cues}>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M${X0 - 20} ${Y0} H${X0 + (X1 - X0 + 60) * lin(0.4, 1.0)}`} fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round" />
        {pts.length > 1 && <polyline points={pts.join(" ")} fill="none" stroke={ORANGE} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
        {fall > 0 && <path d={`M${X1} ${tipY} L${X1 + 30} ${tipY + (Y0 - 10 - tipY) * fall}`} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" />}
      </svg>
      <Place x={X1} y={tipY} scale={1}>
        <Burst r={150} p={lin(7.4, 8.1)} />
      </Place>
      <Place x={1560} y={560} scale={at(0.2, 12)}>
        <div style={{ transform: `translateX(${shake(7.5, 0.6, 10)}px)` }}>
          <Gone g={lin(8.6, 9.0)}>
            <ML size={220} logo={at(0.4, 12)} />
          </Gone>
        </div>
      </Place>
      <Place x={1560} y={590} scale={at(9.0, 10)}>
        <Padlock size={110} />
      </Place>
      <Place x={360} y={660} scale={at(0.0, 12)}>
        <Person size={290} {...yH} />
      </Place>
      <Place x={360} y={380} scale={at(3.0, 11) * (1 - lin(11.4, 11.7))}>
        <Teddy size={110} />
      </Place>
      <Place x={360} y={380} scale={at(11.7, 11)}>
        <Q size={90} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={6.2} until={7.4} x={950} y={830} size={30}>
            Las ventas <Hi>crecen</Hi>
          </Caption>
          <Caption start={9.5} x={1560} y={800} size={32}>
            <span style={{ color: RED, fontWeight: W.bold }}>Cuenta suspendida</span>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 23 · 9:33.6 · Un ex socio denuncia → baja → revisión → te la devuelven → perdón; 48–72 h sin vender, y otra vez ============
export const C23: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, head, no, shake, bump } = useFx();
  const out1 = ease(8.6, 9.2);
  const CX = 960, CY = 500, RX = 360, RY = 240;
  const nodes = [
    { a: -90, t0: 11.8, el: <Padlock size={100} />, label: <>Baja</> },
    { a: 0, t0: 13.2, el: <Magnifier size={100} />, label: <>Revisión</> },
    { a: 90, t0: 15.0, el: <ML size={110} logo={1} />, label: <>Te la devuelven</> },
    { a: 180, t0: 15.8, el: <ChatBubble size={100} />, label: <>Perdón</> },
  ].map((n) => ({ ...n, x: CX + Math.cos((n.a * Math.PI) / 180) * RX, y: CY + Math.sin((n.a * Math.PI) / 180) * RY }));
  const arcP = (i: number) => lin(nodes[i].t0 + 0.2, i === 3 ? nodes[3].t0 + 0.9 : Math.max(nodes[i + 1].t0, nodes[i].t0 + 0.7));
  const timer = at(17.0, 11) * (1 - lin(22.0, 22.3));
  const loop = lin(19.7, 21.9);
  const la = -90 + 360 * loop;
  const passed = (i: number) => bump(19.7 + ((((nodes[i].a + 90) % 360) / 360) * 2.2), 0.12);
  const yH = head([[0, 0.4], [2.9, 0.5], [5.4, 0.2, 0, -8]], { look: no(8.1, 0.9, 0.45) });
  const sH = head([[1.3, -0.4], [2.9, -0.7, 0, 6]]);
  const flags = [0, 1].map((i) => lin(2.9 + i * 0.3, 3.5 + i * 0.3));
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 0.1, s: "pop2" }, { at: 1.3, s: "pop" }, { at: 2.9, s: "whoosh", vol: 0.5 }, { at: 3.2, s: "whoosh", vol: 0.5 }, { at: 3.6, s: "error", vol: 0.5 },
    { at: 5.3, s: "pop2" }, { at: 8.1, s: "error", vol: 0.4 }, { at: 8.6, s: "shrink", vol: 0.5 },
    ...nodes.map((n): Cue => ({ at: n.t0, s: "pop" })), { at: 17.0, s: "pop2" }, { at: 19.7, s: "slide", vol: 0.5 }, { at: 22.4, s: "pop" },
    ...T(p, [{ at: 3.9, s: "tick" }, ...nodes.map((n): Cue => ({ at: n.t0 + 0.5, s: "tick" })), { at: 18.9, s: "tick" }, { at: 23.0, s: "tick" }]),
  ];
  return (
    <Stage start={573.6} p={p} cues={cues}>
      {out1 < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out1})`, transformOrigin: "960px 600px" }}>
          {flags.map((k, i) =>
            k > 0 && k < 1 ? (
              <Place key={i} x={mix(1500, 990, k)} y={mix(470, 480 + i * 60, k) - Math.sin(Math.PI * k) * 80} scale={0.8}>
                <WarnFlag size={80} />
              </Place>
            ) : null,
          )}
          <Place x={960} y={580} scale={at(0.1, 12)}>
            <div style={{ transform: `translateX(${shake(3.6, 0.6, 8) + shake(4.0, 0.5, 6)}px)` }}>
              <ML size={220} logo={at(0.2, 12)} />
            </div>
          </Place>
          <Place x={960} y={330} scale={at(3.6, 11)}>
            <WarnFlag size={100} />
          </Place>
          <Place x={420} y={660} scale={at(0.0, 12)}>
            <Person size={300} {...yH} />
          </Place>
          <Place x={1500} y={660} scale={at(1.3, 12)}>
            <Person size={300} {...sH} />
          </Place>
          <Place x={360} y={380} scale={at(5.3, 11)}>
            <Envelope size={90} />
          </Place>
          <Place x={480} y={380} scale={at(5.5, 11)}>
            <PhoneIcon size={90} />
          </Place>
          <Place x={420} y={380} scale={at(8.1, 10)}>
            <RedX size={110} />
          </Place>
        </div>
      )}
      {/* el ciclo */}
      {t > 9.2 && (
        <>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {nodes.map((n, i) => {
              const a0 = n.a + 22, a1 = n.a + 90 - 22;
              const pp = arcP(i);
              if (pp <= 0) return null;
              const am = a0 + (a1 - a0) * pp;
              const P = (a: number) => [CX + Math.cos((a * Math.PI) / 180) * RX, CY + Math.sin((a * Math.PI) / 180) * RY];
              const [x0, y0] = P(a0), [x1, y1] = P(am);
              return <path key={i} d={`M${x0} ${y0} A${RX} ${RY} 0 0 1 ${x1} ${y1}`} fill="none" stroke={WHITE} strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" />;
            })}
          </svg>
          {loop > 0 && loop < 1 && (
            <Place x={CX + Math.cos((la * Math.PI) / 180) * RX} y={CY + Math.sin((la * Math.PI) / 180) * RY} scale={1}>
              <div style={{ width: 40, height: 40, borderRadius: 20, background: ORANGE }} />
            </Place>
          )}
          {nodes.map((n, i) => (
            <Place key={i} x={n.x} y={n.y} scale={at(n.t0, 12) * passed(i)}>
              <div style={{ width: 170, height: 170, borderRadius: 85, background: "#1A1A1A", border: `5px solid ${WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>{n.el}</div>
            </Place>
          ))}
          <Place x={CX} y={CY} scale={timer}>
            <div style={{ position: "relative" }}>
              <TimerRing size={230} p={1 - lin(17.2, 19.2)} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Tag size={26}>48–72 h</Tag>
              </div>
            </div>
          </Place>
          <Place x={CX} y={CY} scale={at(22.4, 11)}>
            <Teddy size={120} />
          </Place>
        </>
      )}
      {tx(p) && (
        <>
          <Caption start={3.9} until={8.5} x={1500} y={880} size={30}>
            Denuncias de un <Hi>ex socio</Hi>
          </Caption>
          {nodes.map((n, i) => (
            <Caption key={i} start={n.t0 + 0.5} x={i === 1 ? n.x + 170 : i === 3 ? n.x - 170 : n.x + 215} y={n.y} size={28}>
              {n.label}
            </Caption>
          ))}
          <Caption start={18.9} until={22.0} x={CX} y={CY + 125} size={28}>
            <span style={{ color: RED, fontWeight: W.bold }}>Sin vender</span>
          </Caption>
          <Caption start={23.0} x={CX} y={CY + 95} size={28}>
            La semana que <Hi>más se vendía</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 24 · 9:58.5 · El error: todo el negocio adentro de ML. Suspensión, pausa sin stock o cambio de comisión: no depender de una plataforma ============
export const C24: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, shake, bump } = useFx();
  const frame = lin(1.7, 2.3);
  const inside = [
    { x: 960, y: 560, t0: 2.3, el: <Casa size={200} /> },
    { x: 700, y: 640, t0: 2.6, el: <BoxIcon size={110} lit={1} /> },
    { x: 1220, y: 640, t0: 2.8, el: <Person size={150} tone="orange" look={-0.4} /> },
    { x: 720, y: 420, t0: 3.0, el: <Coin size={70} /> },
    { x: 1200, y: 420, t0: 3.2, el: <Coin size={70} /> },
  ];
  const dead = lin(5.6, 6.2);
  const out1 = ease(6.9, 7.4);
  const cards = [
    { x: 520, t0: 7.9, el: <Padlock size={130} /> },
    { x: 960, t0: 9.4, el: <PauseIcon size={140} /> },
    { x: 1400, t0: 19.4, el: <PercentTag size={150} /> },
  ];
  const conv = ease(22.3, 23.1);
  const pillar = lin(22.9, 23.4);
  const cues: Cue[] = [
    { at: 1.0, s: "error", vol: 0.4 }, { at: 1.7, s: "expand", vol: 0.5 }, ...inside.map((it): Cue => ({ at: it.t0, s: "pluck" })), { at: 3.9, s: "pop2" },
    { at: 5.4, s: "click" }, { at: 5.6, s: "shrink", vol: 0.5 }, { at: 6.9, s: "whoosh", vol: 0.4 },
    { at: 7.9, s: "pop" }, { at: 9.4, s: "pop" }, { at: 14.5, s: "shrink", vol: 0.5 }, { at: 15.6, s: "error", vol: 0.4 }, { at: 19.4, s: "pop" }, { at: 20.2, s: "rise", vol: 0.5 },
    { at: 22.3, s: "whoosh", vol: 0.5 }, { at: 23.0, s: "pop" }, { at: 23.4, s: "whip", vol: 0.4 },
    ...T(p, [{ at: 4.9, s: "tick" }, { at: 8.4, s: "tick" }, { at: 10.4, s: "tick" }, { at: 16.0, s: "tick" }, { at: 20.6, s: "tick" }, { at: 24.9, s: "tick" }]),
  ];
  return (
    <Stage start={598.5} p={p} cues={cues}>
      {out1 < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out1}) translateX(${shake(5.4, 0.6, 8)}px)`, transformOrigin: "960px 540px" }}>
          <div style={{ position: "absolute", left: 560, top: 300, width: 800, height: 500, borderRadius: 48, border: `6px solid ${WHITE}`, background: "#1A1A1A", boxSizing: "border-box", transform: `scale(${0.85 + 0.15 * frame})`, opacity: frame, filter: dead > 0 ? `brightness(${1 - 0.3 * dead})` : undefined }} />
          {inside.map((it, i) => (
            <Place key={i} x={it.x} y={it.y} scale={at(it.t0, 12)}>
              <Gone g={dead * 0.8}>{it.el}</Gone>
            </Place>
          ))}
          <Place x={960} y={300} scale={at(3.9, 11)}>
            <MLLogo size={130} />
          </Place>
          <Place x={960} y={800} scale={at(5.4, 9)}>
            <Padlock size={130} />
          </Place>
        </div>
      )}
      {t > 7.4 && conv < 1 &&
        cards.map((c, i) => (
          <Place key={i} x={mix(c.x, 960, conv)} y={mix(500, 760, conv)} scale={at(c.t0, 12) * (1 - conv) * (i === 2 ? bump(20.2, 0.1) : 1)}>
            <Card>{c.el}</Card>
          </Place>
        ))}
      <Place x={1060} y={430} scale={at(14.5, 11) * (1 - conv)}>
        <Down size={90} color={WHITE} />
      </Place>
      <Place x={1060} y={600} scale={at(15.6, 11) * (1 - conv)}>
        <Down size={90} />
      </Place>
      <Place x={1520} y={380} scale={at(20.2, 11) * (1 - conv)}>
        <Up size={90} color={RED} />
      </Place>
      {/* todo sobre un solo pilar */}
      {pillar > 0 && (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `rotate(${Math.sin(Math.max(0, t - 23.4) * 3) * 3 * (t > 23.4 ? 1 : 0)}deg)`, transformOrigin: "960px 860px" }}>
          <div style={{ position: "absolute", left: 935, top: 860 - 360 * pillar, width: 50, height: 360 * pillar, borderRadius: "10px 10px 0 0", background: WHITE }} />
          <Place x={960} y={860 - 360 * pillar - 85} scale={at(23.0, 12)}>
            <Casa size={210} />
          </Place>
          <Place x={960} y={680} scale={at(23.2, 11)}>
            <MLLogo size={80} />
          </Place>
        </div>
      )}
      <Floor x0={760} x1={1160} y={860} p={pillar} />
      {tx(p) && (
        <>
          <Caption start={4.9} until={6.8} x={960} y={900} size={32}>
            Todo <Hi>adentro</Hi> de Mercado Libre
          </Caption>
          <Caption start={8.4} until={22.2} x={520} y={700} size={30}>
            Suspensión
          </Caption>
          <Caption start={10.4} until={22.2} x={960} y={700} size={30}>
            Sin stock: <Hi>pausa</Hi>
          </Caption>
          <Caption start={16.0} until={22.2} x={960} y={760} size={28}>
            Perdés <span style={{ color: RED, fontWeight: W.bold }}>posición</span>
          </Caption>
          <Caption start={20.6} until={22.2} x={1400} y={700} size={30}>
            Cambio de <Hi>comisión</Hi>
          </Caption>
          <Caption start={24.9} x={960} y={930} size={32}>
            No dependas de <Hi>una sola plataforma</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 25 · 10:24.1 · "No construyas tu casa en el terreno del vecino" ============
export const C25: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, bump } = useFx();
  const drop = lin(3.4, 3.9);
  const move = ease(5.8, 6.6);
  const hx = mix(1300, 620, move);
  const hy = mix(mix(-120, 650, drop), 650, move) - Math.sin(Math.PI * move) * 140;
  const cues: Cue[] = [
    { at: 0.2, s: "slide", vol: 0.4 }, { at: 0.6, s: "slide", vol: 0.4 }, { at: 1.0, s: "pop" }, { at: 3.4, s: "whoosh", vol: 0.6 }, { at: 3.9, s: "pop2" },
    { at: 5.2, s: "error", vol: 0.6 }, { at: 5.8, s: "whoosh", vol: 0.5 }, { at: 6.6, s: "pop" }, { at: 6.8, s: "check" },
    ...T(p, [{ at: 1.3, s: "tick" }, { at: 4.4, s: "tick" }]),
  ];
  return (
    <Stage start={624.1} p={p} cues={cues}>
      <div style={{ position: "absolute", left: 370, top: 700, transform: `scaleX(${lin(0.2, 0.7)})`, transformOrigin: "left" }}>
        <Fence w={500} />
      </div>
      <div style={{ position: "absolute", left: 1050, top: 700, transform: `scaleX(${lin(0.6, 1.1)})`, transformOrigin: "left" }}>
        <Fence w={500} />
      </div>
      {/* cartel del vecino */}
      <Place x={1500} y={580} scale={at(1.0, 12)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ padding: 10, borderRadius: 16, background: "#1A1A1A", border: `4px solid ${WHITE}` }}>
            <MLLogo size={80} />
          </div>
          <div style={{ width: 10, height: 70, background: WHITE }} />
        </div>
      </Place>
      {drop > 0 && (
        <Place x={hx} y={hy} scale={bump(3.9, 0.1) * bump(6.6, 0.08)}>
          <Casa size={240} />
        </Place>
      )}
      <Place x={1300} y={620} scale={at(5.2, 10) * (1 - lin(5.7, 5.9))}>
        <RedX size={130} />
      </Place>
      <Place x={760} y={480} scale={at(6.8, 10)}>
        <CheckCircle size={80} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={1.3} x={620} y={830} size={30}>
            Tu terreno
          </Caption>
          <Caption start={4.4} x={1300} y={830} size={30}>
            Terreno del <Hi>vecino</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 26 · 10:38.2 · La casa sobre dos pilares: si cae ML, sigo vendiendo. ¿Cerrar ML? No: sumá tu web ============
export const C26: React.FC<TxProps> = (p) => {
  const { at, lin, ease, t, shake, bump } = useFx();
  const BASE = 860, TOP = 480;
  const grow = lin(0.0, 0.6);
  const drop = ease(1.8, 2.6);
  const back = ease(6.4, 7.0);
  const mlOff = t < 6 ? drop : 1 - back;
  const tilt = -4 * lin(2.2, 2.6) * (1 - lin(3.2, 3.8)) + shake(2.6, 0.6, 1.5);
  const ph = (BASE - TOP) * grow;
  const cues: Cue[] = [
    { at: 0.0, s: "rise", vol: 0.5 }, { at: 0.5, s: "pop" }, { at: 1.8, s: "whip", vol: 0.6 }, { at: 2.4, s: "shrink", vol: 0.5 }, { at: 4.3, s: "check" },
    { at: 6.4, s: "rise", vol: 0.4 }, { at: 6.8, s: "pop2" }, { at: 8.1, s: "error", vol: 0.5 }, { at: 9.0, s: "check" }, { at: 13.5, s: "ding" },
    ...T(p, [{ at: 4.6, s: "tick" }, { at: 8.4, s: "tick" }, { at: 14.2, s: "tick" }]),
  ];
  return (
    <Stage start={638.2} p={p} cues={cues}>
      <Floor x0={640} x1={1280} y={BASE} p={lin(0, 0.4)} />
      {/* pilar Mercado Libre (fino) */}
      <div style={{ position: "absolute", left: 0, top: 420 * mlOff, width: 1920, height: 1080, opacity: 1 - mlOff }}>
        <div style={{ position: "absolute", left: 800, top: BASE - ph, width: 70, height: ph, background: GREYBAR, borderRadius: "8px 8px 0 0" }} />
        <Place x={835} y={680} scale={at(0.6, 12)}>
          <MLLogo size={80} />
        </Place>
        <Place x={835} y={580} scale={at(9.0, 10)}>
          <CheckCircle size={60} />
        </Place>
      </div>
      {/* pilar web (grueso) */}
      <div style={{ position: "absolute", left: 1010, top: BASE - ph, width: 150, height: ph, background: grad, borderRadius: "10px 10px 0 0", transform: `scaleX(${bump(13.5, 0.08)})`, transformOrigin: "1085px 860px" }} />
      <Place x={1085} y={680} scale={at(0.6, 12) * bump(13.5, 0.12)}>
        <BrowserIcon size={110} />
      </Place>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `rotate(${tilt}deg)`, transformOrigin: "1085px 480px" }}>
        <Place x={980} y={TOP - 120} scale={at(0.5, 12)}>
          <Casa size={300} />
        </Place>
      </div>
      <Place x={1260} y={290} scale={at(4.3, 10) * (1 - lin(6.2, 6.4))}>
        <CheckCircle size={80} />
      </Place>
      <Place x={640} y={420} scale={at(6.8, 11) * (1 - lin(8.0, 8.2))}>
        <Q size={90} />
      </Place>
      <Place x={640} y={420} scale={at(8.1, 10) * (1 - lin(12.6, 12.9))}>
        <RedX size={100} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={4.6} until={6.3} x={960} y={940} size={32}>
            Mi negocio <Hi>sigue vendiendo</Hi>
          </Caption>
          <Caption start={8.4} until={13.4} x={960} y={940} size={32}>
            ¿Cerrar Mercado Libre? <span style={{ color: RED, fontWeight: W.bold }}>No</span>
          </Caption>
          <Caption start={14.2} x={960} y={940} size={32}>
            Armá tu <Hi>página web</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 27 · 10:52.7 · ¿Cuándo armo la web? 1.ª importación → ML → se vende y reimportás (comprobado) → web ============
export const C27: React.FC<TxProps> = (p) => {
  const { at, lin, mix, t, focus, bump } = useFx();
  const Y = 520;
  const steps = [
    { x: 330, t0: 2.3, el: <Container w={220} />, label: <>1.ª importación</> },
    { x: 750, t0: 4.6, el: <ML size={150} logo={1} />, label: <>Vendés en <Hi>Mercado Libre</Hi></> },
    { x: 1170, t0: 7.6, el: <Container w={220} />, label: <>Se vende: <Hi>reimportás</Hi></> },
    { x: 1590, t0: 14.6, el: <BrowserIcon size={190} />, label: <Hi>Arrancás la web</Hi> },
  ];
  const alt = lin(16.0, 17.4) * (1 - lin(22.6, 23.1));
  const runner = lin(24.5, 27.3);
  const rx = mix(330, 1590, runner);
  const cues: Cue[] = [
    { at: 0.3, s: "pop2" }, ...steps.flatMap((s): Cue[] => [{ at: s.t0, s: "pop" }, { at: s.t0 + 0.7, s: "whoosh", vol: 0.4 }]),
    { at: 8.2, s: "check" }, { at: 12.6, s: "pop2" }, { at: 16.0, s: "slide", vol: 0.4 }, { at: 19.2, s: "pluck" }, { at: 22.6, s: "shrink", vol: 0.4 }, { at: 24.5, s: "slide", vol: 0.5 }, { at: 27.3, s: "ding" },
    ...T(p, [...steps.map((s): Cue => ({ at: s.t0 + 0.9, s: "tick" })), { at: 13.1, s: "tick" }]),
  ];
  return (
    <Stage start={652.7} p={p} cues={cues}>
      <Place x={960} y={220} scale={at(0.3, 11) * (1 - lin(2.0, 2.3))}>
        <Q size={110} />
      </Place>
      {steps.slice(1).map((s, i) => (
        <Dash key={i} a={[steps[i].x, Y]} b={[s.x, Y]} p={lin(s.t0 + 0.6, s.t0 + 1.0)} gap={125} color={WHITE} off={t * 30} />
      ))}
      {alt > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={`M330 ${Y - 140} Q960 ${Y - 470} 1590 ${Y - 140}`} fill="none" stroke={ORANGE} strokeWidth={6} strokeDasharray={`14 12`} strokeLinecap="round" opacity={alt} style={{ clipPath: `inset(0 ${100 - 100 * lin(16.0, 17.4)}% 0 0)` }} />
        </svg>
      )}
      <Place x={960} y={Y - 305} scale={at(19.2, 11) * (1 - lin(22.6, 23.1))}>
        <Q size={80} />
      </Place>
      {steps.map((s, i) => {
        // cada paso aparece en su lugar (desde el centro pasaría por encima de los pasos ya ubicados)
        const f = focus(s.t0, 99, [s.x, Y], 1, 1.25, [s.x, Y]);
        const pass = runner > 0 ? bump(24.5 + (i / 3) * 2.8, 0.12) : 1;
        return (
          <Place key={i} x={f.x} y={f.y} scale={f.scale * pass}>
            {s.el}
          </Place>
        );
      })}
      <Place x={1290} y={Y - 80} scale={at(8.2, 10)}>
        <CheckCircle size={60} />
      </Place>
      <Place x={1170} y={Y - 170} scale={at(12.6, 11)}>
        <Shield size={100} />
      </Place>
      {runner > 0 && runner < 1 && (
        <Place x={rx} y={Y + 110} scale={1}>
          <div style={{ width: 34, height: 34, borderRadius: 17, background: ORANGE }} />
        </Place>
      )}
      {tx(p) && (
        <>
          {steps.map((s, i) => (
            <Caption key={i} start={s.t0 + 0.9} x={s.x} y={Y + 170} size={28}>
              {s.label}
            </Caption>
          ))}
          <Caption start={13.1} x={1170} y={Y + 215} size={28}>
            Producto <Hi>comprobado</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};
