import React from "react";
import { Caption, Hi, ORANGE, Person, Place, RED, WHITE, W, fontFamily } from "../kit/style";
import { Chair, CheckCircle, Coin, DocIcon, GlyphBadge, RedX, TimerRing, VideoCard } from "../kit/icons";
import { Cart, Desk, Megaphone, Padlock, SearchPage, WarnFlag } from "../kit/icons2";
import type { Cue } from "../kit/sfx";
import { BoxIcon, BrowserIcon, ClockIcon, Envelope, PercentTag, SocialIcon } from "../kit/tx";
import type { TxProps } from "../kit/types";
import { Charger, Dash, Floor, Gone, Heart, LedBulb, ML, MLLogo, Magnifier, Num, Pain, PhoneCase, PhoneIcon, Pill, Pixel, Q, Shirt, Sparkle, Stage, T, Tag, VBar, WalkingPad, crowdPos, grad, tx, useFx } from "./common";

const GREYBAR = "#BDBDBD";

// ============ 10 · 4:36.6 · La walking pad se ofrece primero a los que ya compraron y están contentos; hay que poder contactarlos ============
export const C10: React.FC<TxProps> = (p) => {
  const { at, lin, mix, t, focus, head, yes, bump } = useFx();
  const pad = focus(0.0, 1.2, [440, 370], 1, 1.35, [960, 420]);
  const fly = lin(12.6, 13.6);
  const padX = mix(pad.x, 1450, fly), padY = mix(pad.y, 430, fly) - Math.sin(Math.PI * fly) * 120;
  const padS = pad.scale * (1 - lin(13.9, 14.3));
  const custs = [1280, 1450, 1620];
  const checks = [
    { t0: 7.0, y: 380, label: "Calidad" },
    { t0: 8.4, y: 490, label: "Atención" },
    { t0: 10.4, y: 600, label: "Llegó a tiempo" },
  ];
  const chkOut = lin(11.8, 12.3);
  const line = lin(17.4, 18.4);
  const yH = head([[0.6, 0.3], [2.6, 0.6], [17.4, 0.6]]);
  const cH = (i: number) => head([[2.4, -0.4], [12.8, -0.6, 0, -6], [14.2, -0.3]], { nod: yes(5.6 + i * 0.15, 0.8, 22) + yes(14.4 + i * 0.1, 0.7, 18) });
  const items = [
    { t0: 20.6, el: <PhoneIcon size={90} /> },
    { t0: 21.0, el: <Envelope size={90} /> },
  ];
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 1.2, s: "whoosh", vol: 0.5 }, { at: 0.6, s: "pop2" },
    ...custs.map((_, i): Cue => ({ at: 2.4 + i * 0.15, s: "pop", vol: 0.8 })), ...custs.map((_, i): Cue => ({ at: 4.3 + i * 0.12, s: "pluck" })),
    ...checks.map((c): Cue => ({ at: c.t0, s: "check" })), { at: 11.8, s: "shrink", vol: 0.4 }, { at: 12.6, s: "whoosh", vol: 0.6 }, { at: 13.9, s: "pop2" }, { at: 14.5, s: "ding" },
    { at: 17.4, s: "slide", vol: 0.4 }, { at: 20.6, s: "whoosh", vol: 0.5 }, { at: 21.0, s: "whoosh", vol: 0.5 }, { at: 21.8, s: "pop" },
    ...T(p, [{ at: 4.8, s: "tick" }, ...checks.map((c): Cue => ({ at: c.t0 + 0.3, s: "tick" })), { at: 14.9, s: "tick" }, { at: 22.2, s: "tick" }]),
  ];
  return (
    <Stage start={276.6} p={p} cues={cues}>
      <Place x={pad.x + 150} y={pad.y - 90} scale={at(0.4, 11) * (1 - lin(1.2, 1.5))}>
        <Q size={80} />
      </Place>
      <Dash a={[440, 560]} b={[1450, 560]} p={line} gap={170} color={ORANGE} off={t * 40} />
      {items.map((it, i) => {
        const k = lin(it.t0, it.t0 + 0.8);
        return k > 0 && k < 1 ? (
          <Place key={i} x={mix(560, 1300, k)} y={500 - i * 0} scale={1}>
            {it.el}
          </Place>
        ) : null;
      })}
      <Place x={440} y={690} scale={at(0.6, 12)}>
        <Person size={300} {...yH} />
      </Place>
      {custs.map((x, i) => (
        <React.Fragment key={i}>
          <Place x={x} y={700} scale={at(2.4 + i * 0.15, 12) * bump(21.8, 0.06)}>
            <Person size={230} tone="orange" {...cH(i)} />
          </Place>
          <Place x={x} y={500} scale={at(4.3 + i * 0.12, 11) * (1 - lin(17.0, 17.3))}>
            <Desk size={90} color={WHITE} />
          </Place>
        </React.Fragment>
      ))}
      {checks.map((c, i) => (
        <Place key={i} x={800} y={c.y} scale={at(c.t0, 11) * (1 - chkOut)}>
          <CheckCircle size={62} />
        </Place>
      ))}
      {padS > 0.01 && (
        <Place x={padX} y={padY} scale={padS}>
          <WalkingPad size={280} />
        </Place>
      )}
      <Place x={1450} y={330} scale={at(14.5, 10) * (1 - lin(17.0, 17.3))}>
        <CheckCircle size={100} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={4.8} until={16.9} x={1450} y={880} size={30}>
            Ya compraron y están <Hi>contentos</Hi>
          </Caption>
          {checks.map((c, i) => (
            <Caption key={i} start={c.t0 + 0.3} until={11.8} x={860 + c.label.length * 8.5} y={c.y} size={30}>
              {c.label}
            </Caption>
          ))}
          <Caption start={14.9} until={16.9} x={1450} y={220} size={32}>
            Mucho <Hi>más fácil</Hi>
          </Caption>
          <Caption start={22.2} x={960} y={930} size={32}>
            Los tenés que poder <Hi>contactar</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 11 · 5:00.9 · Sin mail ni teléfono (si los pedís, sanción); la promo no llega; se pierde la segunda venta ============
export const C11: React.FC<TxProps> = (p) => {
  const { at, lin, mix, head, no, shake, bump } = useFx();
  const Y = { x: 440, y: 660 }, C = { x: 1480, y: 660 };
  const contact = [
    { t0: 1.0, x1: 860, el: <Envelope size={90} /> },
    { t0: 1.6, x1: 1060, el: <PhoneIcon size={90} /> },
  ];
  const lock = at(2.2, 11);
  const ask = at(2.8, 11) * (1 - lin(3.8, 4.0));
  const flag = at(3.9, 10) * (1 - lin(5.8, 6.1));
  const promoGo = lin(11.4, 12.0);
  const bounce = lin(12.0, 12.6);
  const promoX = (x0: number) => mix(mix(x0, 820, promoGo), x0, bounce);
  const promoG = lin(12.2, 12.6);
  const yH = head([[0, 0.4], [2.8, 0.5, 0, 6], [4.0, 0.3, 0, -8], [12.2, 0.6]], { look: no(12.4, 0.9, 0.4) });
  const cH = head([[0, -0.4], [1.0, -0.6], [13.4, -0.4, 0, 8]]);
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 0.1, s: "pop2" }, { at: 0.2, s: "pop" }, { at: 1.0, s: "whoosh", vol: 0.5 }, { at: 1.6, s: "whoosh", vol: 0.5 }, { at: 2.2, s: "click" },
    { at: 2.8, s: "pluck" }, { at: 3.9, s: "error", vol: 0.6 }, { at: 6.3, s: "pop" }, { at: 8.3, s: "pop2" }, { at: 11.4, s: "whoosh", vol: 0.6 }, { at: 12.0, s: "error", vol: 0.5 },
    { at: 15.9, s: "pop" }, { at: 16.8, s: "error", vol: 0.5 }, { at: 18.0, s: "shrink", vol: 0.4 },
    ...T(p, [{ at: 2.6, s: "tick" }, { at: 4.4, s: "tick" }, { at: 12.8, s: "tick" }, { at: 17.3, s: "tick" }]),
  ];
  return (
    <Stage start={300.9} p={p} cues={cues}>
      {contact.map((c, i) => {
        const k = lin(c.t0, c.t0 + 0.6);
        return (
          <Place key={i} x={mix(C.x, c.x1, k)} y={mix(C.y - 200, 300, k)} scale={at(c.t0 - 0.2, 12)}>
            {c.el}
          </Place>
        );
      })}
      <Place x={960} y={600} scale={at(0.0, 12) * bump(12.0, 0.06)}>
        <ML size={230} logo={at(0.2, 12)} />
      </Place>
      <Place x={960} y={235} scale={lock}>
        <Padlock size={90} />
      </Place>
      <Place x={Y.x} y={Y.y} scale={at(0.0, 12)}>
        <div style={{ transform: `translateX(${shake(3.9, 0.6, 8)}px)` }}>
          <Person size={300} {...yH} />
        </div>
      </Place>
      <Place x={C.x} y={C.y} scale={at(0.1, 12)}>
        <Person size={300} tone="orange" {...cH} />
      </Place>
      <Place x={Y.x} y={400} scale={ask}>
        <Q size={90} />
      </Place>
      <Place x={Y.x} y={400} scale={flag}>
        <WarnFlag size={110} />
      </Place>
      {/* promo y producto nuevo: no llegan */}
      <Place x={promoX(400)} y={390} scale={at(6.3, 11)}>
        <Gone g={promoG}>
          <PercentTag size={110} />
        </Gone>
      </Place>
      <Place x={promoX(530)} y={390} scale={at(8.3, 11)}>
        <Gone g={promoG}>
          <BoxIcon size={110} lit={1} />
        </Gone>
      </Place>
      <Place x={760} y={330} scale={at(12.0, 10) * (1 - lin(15.4, 15.7))}>
        <RedX size={80} />
      </Place>
      {/* segunda venta perdida */}
      <Place x={C.x} y={390} scale={at(15.9, 11)}>
        <Gone g={lin(16.8, 17.2)}>
          <Pill label="2ª venta" size={40} />
        </Gone>
      </Place>
      <Place x={C.x} y={390} scale={at(16.8, 10)}>
        <RedX size={90} />
      </Place>
      {[0, 1, 2].map((i) => (
        <Place key={i} x={C.x - 120 + i * 120} y={mix(300, 330, lin(18.0, 18.5))} scale={at(17.6 + i * 0.1, 12) * (1 - lin(18.2 + i * 0.1, 18.6 + i * 0.1))}>
          <Coin size={50} />
        </Place>
      ))}
      {tx(p) && (
        <>
          <Caption start={2.6} until={4.3} x={960} y={860} size={32}>
            Sin <Hi>mail</Hi> ni <Hi>teléfono</Hi>
          </Caption>
          <Caption start={4.4} until={6.1} x={Y.x} y={870} size={30}>
            <span style={{ color: RED, fontWeight: W.bold }}>Sanción</span>
          </Caption>
          <Caption start={12.8} until={16.0} x={960} y={860} size={32}>
            No les puedo <Hi>avisar</Hi>
          </Caption>
          <Caption start={17.3} x={C.x} y={870} size={30}>
            La que <Hi>más plata</Hi> deja
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 12 · 5:20.2 · No es tu cliente, es de Mercado Libre: teléfono, mail y contacto quedan del lado de ML ============
export const C12: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, head, no, bump } = useFx();
  const S = { x: 1500, y: 580 };
  const cl = ease(6.3, 7.0);
  const CX = mix(960, 1230, cl);
  const items = [
    { t0: 8.1, el: <PhoneIcon size={80} /> },
    { t0: 9.3, el: <Envelope size={80} /> },
    { t0: 10.8, el: <DocIcon size={80} /> },
  ];
  const yH = head([[0, 0.4], [6.4, 0.6, 0, -6], [11.4, 0.4, 10]], { look: no(5.9, 0.9, 0.4) + no(11.5, 0.9, 0.4) });
  const cH = head([[0.3, -0.2], [6.6, 0.5], [8.0, 0.4]]);
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 0.1, s: "pop2" }, { at: 0.3, s: "pop" }, { at: 6.3, s: "whoosh", vol: 0.5 },
    ...items.flatMap((it): Cue[] => [{ at: it.t0, s: "pop2" }, { at: it.t0 + 0.6, s: "click", vol: 0.5 }]),
    { at: 11.4, s: "click" },
    ...T(p, [{ at: 7.4, s: "tick" }, { at: 11.9, s: "tick" }]),
  ];
  const hits = items.reduce((a, it) => a * bump(it.t0 + 0.6, 0.06), 1);
  return (
    <Stage start={320.2} p={p} cues={cues}>
      {items.map((it, i) => {
        const k = lin(it.t0 + 0.1, it.t0 + 0.6);
        return k < 1 ? (
          <Place key={i} x={mix(CX, S.x, k)} y={mix(400, S.y, k) - Math.sin(Math.PI * k) * 90} scale={at(it.t0, 12) * (1 - 0.6 * k)}>
            {it.el}
          </Place>
        ) : null;
      })}
      <Place x={S.x} y={S.y} scale={at(0.1, 12) * hits}>
        <ML size={240} logo={at(0.3, 12)} />
      </Place>
      <Place x={S.x} y={S.y + 20} scale={at(11.4, 10)}>
        <Padlock size={110} />
      </Place>
      <Place x={420} y={660} scale={at(0.0, 12)}>
        <Person size={300} {...yH} />
      </Place>
      <Place x={CX} y={660} scale={at(0.3, 12)}>
        <Person size={280} tone="orange" {...cH} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={7.4} x={S.x} y={830} size={30}>
            Es de <Hi>Mercado Libre</Hi>
          </Caption>
          <Caption start={11.9} x={420} y={880} size={30}>
            No nosotros
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 13 · 5:32.2 · Píxel: registra a los que compraron y a los que no → Black Friday: anuncio con descuento y 24 h → remarketing ============
export const C13: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, focus, bump, shake } = useFx();
  const web = focus(1.4, 2.4, [620, 480], 1, 1.3, [960, 480]);
  const webOut = ease(12.4, 13.0);
  const toC = ease(12.8, 13.6);
  const bought = [0, 3, 5];
  const grid = crowdPos(8, 4, 1300, 480, 130, 200).map(([x, y], i) => [x + (i >= 4 ? 30 : 0), y] as [number, number]);
  const gx = (x: number) => mix(x, x - 340, toC);
  const gy = (y: number) => mix(y, y + 120, toC);
  const ad = at(15.8, 12);
  const timer = at(24.9, 11);
  const conv = (i: number) => lin(29.1 + i * 0.18, 29.4 + i * 0.18);
  const greys = [1, 2, 4, 6, 7];
  const cues: Cue[] = [
    { at: 1.4, s: "pop" }, { at: 2.4, s: "whoosh", vol: 0.5 }, { at: 3.1, s: "pop2" }, { at: 6.4, s: "slide", vol: 0.4 },
    ...grid.map((_, i): Cue => ({ at: 6.6 + i * 0.15, s: "pluck", vol: 0.6 })), { at: 9.8, s: "check" }, { at: 11.3, s: "pluck" },
    { at: 12.4, s: "shrink", vol: 0.5 }, { at: 12.8, s: "slide", vol: 0.4 }, { at: 15.8, s: "pop" }, { at: 16.6, s: "whoosh", vol: 0.5 }, { at: 21.6, s: "pop2" }, { at: 24.9, s: "pop" }, { at: 27.5, s: "error", vol: 0.4 },
    ...greys.map((_, i): Cue => ({ at: 29.1 + i * 0.18, s: "coin", vol: 0.5 })), { at: 30.8, s: "ding" },
    ...T(p, [{ at: 7.4, s: "tick" }, { at: 14.0, s: "tick" }, { at: 26.0, s: "tick" }, { at: 31.0, s: "tick" }]),
  ];
  return (
    <Stage start={332.2} p={p} cues={cues}>
      {webOut < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - webOut})`, transformOrigin: "620px 480px" }}>
          <Place x={web.x} y={web.y} scale={web.scale}>
            <BrowserIcon size={320} />
          </Place>
          <Place x={760} y={360} scale={at(3.1, 11) * bump(9.8, 0.1)}>
            <Pixel size={80} />
          </Place>
          <Dash a={[800, 420]} b={[1100, 470]} p={lin(6.4, 6.9)} gap={50} color={ORANGE} off={t * 40} />
        </div>
      )}
      {/* anuncio con descuento y reloj de 24 h */}
      {greys.map((gi, i) => (
        <Dash key={gi} a={[960, 350]} b={[gx(grid[gi][0]), gy(grid[gi][1]) - 60]} p={lin(16.6 + i * 0.12, 17.2 + i * 0.12) * (1 - lin(29.0, 29.4))} gap={70} color={ORANGE} off={t * 40} />
      ))}
      <Place x={960} y={300} scale={ad}>
        <VideoCard size={210} ad />
      </Place>
      <Place x={1075} y={230} scale={at(21.6, 11)}>
        <PercentTag size={80} />
      </Place>
      <Place x={760} y={300} scale={timer}>
        <div style={{ position: "relative", transform: `translateX(${shake(27.5, 0.7, 6)}px)` }}>
          <TimerRing size={130} p={1 - lin(25.2, 29.0) * 0.85} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Tag size={34} color={t > 27.5 ? RED : WHITE}>24 h</Tag>
          </div>
        </div>
      </Place>
      {grid.map(([x, y], i) => {
        const isB = bought.includes(i);
        const lit = isB ? lin(9.8 + bought.indexOf(i) * 0.15, 10.1 + bought.indexOf(i) * 0.15) : conv(greys.indexOf(i));
        return (
          <React.Fragment key={i}>
            <Place x={gx(x)} y={gy(y)} scale={at(6.6 + i * 0.15, 12) * (lit > 0.5 ? bump(isB ? 10 : 29.3 + greys.indexOf(i) * 0.18, 0.12) : 1)}>
              <Person size={150} tone={lit > 0.5 ? "orange" : "white"} look={toC > 0.5 ? (gx(x) < 960 ? 0.3 : -0.3) : -0.5} />
            </Place>
            {!isB && (
              <Place x={gx(x) + 50} y={gy(y) - 95} scale={at(30.0 + greys.indexOf(i) * 0.15, 11) * (t > 29.9 ? 1 : 0)}>
                <Coin size={40} />
              </Place>
            )}
          </React.Fragment>
        );
      })}
      {tx(p) && (
        <>
          <Caption start={3.6} until={12.3} x={760} y={280} size={28}>
            <Hi>Píxel</Hi>
          </Caption>
          <Caption start={7.4} until={12.3} x={1300} y={780} size={30}>
            Registra a <Hi>cada visita</Hi>
          </Caption>
          <Caption start={14.0} until={15.6} x={960} y={330} size={34}>
            <Hi>Black Friday</Hi>
          </Caption>
          <Caption start={26.0} until={30.6} x={960} y={930} size={32}>
            Genera <Hi>escasez</Hi>
          </Caption>
          <Caption start={31.0} x={960} y={930} size={34}>
            <Hi>Remarketing</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 14 · 6:46.4 · Problema 2: solo le vendés a la gente que ya te busca (cargador roto, funda nueva) ============
export const C14: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, focus, head, no } = useFx();
  const card = focus(0.2, 99, [960, 470], 1, 1.25, [960, 470]);
  const cardOut = ease(2.4, 2.9);
  const P = focus(2.6, 3.6, [560, 660], 1, 1.25, [960, 660]);
  const page = at(3.8, 12);
  const PX = 1340, PY = 500, PW = 440;
  const rowY = (r: number) => PY - (70 + 6 * 62) / 2 + 70 + r * 62 + 8;
  const charger = at(10.3, 11) * (1 - lin(17.1, 17.4));
  const caseIn = at(17.4, 11);
  const ad = at(20.3, 12);
  const pH = head([[2.6, 0], [3.8, 0.6], [10.4, 0.2, 10], [11.6, 0, 0, -8], [15.4, 0.7], [17.4, 0.2, 10], [18.6, 0.7], [20.5, 0.4, -6], [21.4, 0.6]], { look: no(22.0, 1.0, 0.45) });
  const cues: Cue[] = [
    { at: 0.2, s: "pop" }, { at: 2.4, s: "shrink", vol: 0.4 }, { at: 2.6, s: "pop" }, { at: 3.6, s: "whoosh", vol: 0.5 }, { at: 3.8, s: "slide", vol: 0.5 },
    { at: 10.3, s: "pop2" }, { at: 11.5, s: "error", vol: 0.4 }, { at: 15.6, s: "pluck" }, { at: 16.8, s: "check" }, { at: 17.4, s: "pop2" }, { at: 18.6, s: "pluck" }, { at: 19.4, s: "check" },
    { at: 20.3, s: "pop" }, { at: 22.4, s: "error", vol: 0.5 },
    ...T(p, [{ at: 1.0, s: "tick" }, { at: 17.0, s: "tick" }, { at: 22.9, s: "tick" }]),
  ];
  return (
    <Stage start={406.4} p={p} cues={cues}>
      {cardOut < 1 && (
        <Place x={card.x} y={card.y} scale={card.scale * (1 - cardOut)}>
          <div style={{ width: 240, height: 300, borderRadius: 28, background: grad, border: `5px solid ${WHITE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontWeight: W.semibold, fontSize: 130, color: WHITE }}>2</div>
        </Place>
      )}
      <Place x={PX} y={PY} scale={page}>
        <div style={{ position: "relative" }}>
          <SearchPage w={PW} rows={6} highlight={lin(18.6, 19.2) > 0 ? 4 : 2} hp={lin(15.6, 16.3) * (1 - lin(17.2, 17.5)) + lin(18.6, 19.2)} />
          <div style={{ position: "absolute", left: PW / 2 - 45, top: -120 }}>
            <MLLogo size={90} />
          </div>
        </div>
      </Place>
      <Place x={PX + PW / 2 + 60} y={rowY(2)} scale={at(16.8, 10) * (1 - lin(17.2, 17.5))}>
        <CheckCircle size={60} />
      </Place>
      <Place x={PX + PW / 2 + 60} y={rowY(4)} scale={at(19.4, 10)}>
        <CheckCircle size={60} />
      </Place>
      <Place x={P.x} y={P.y} scale={P.scale}>
        <Person size={320} {...pH} />
      </Place>
      <Place x={mix(700, 720, lin(15.0, 15.6))} y={600} scale={at(3.0, 12)}>
        <Magnifier size={110} />
      </Place>
      <Place x={560} y={360} scale={charger}>
        <Charger size={140} broken={lin(11.4, 11.9)} />
      </Place>
      <Place x={560} y={360} scale={caseIn}>
        <PhoneCase size={140} />
      </Place>
      <Place x={960} y={240} scale={ad}>
        <VideoCard size={190} ad />
      </Place>
      <Place x={960} y={240} scale={at(22.4, 10)}>
        <RedX size={100} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={1.0} until={2.4} x={960} y={700} size={32}>
            Solo le vendés al que <Hi>ya te busca</Hi>
          </Caption>
          <Caption start={17.0} until={20.2} x={560} y={880} size={30}>
            Busca cuando lo <Hi>necesita</Hi>
          </Caption>
          <Caption start={22.9} x={960} y={930} size={30}>
            No lo compra por un <Hi>anuncio lindo</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 15 · 7:19.6 · Productos de deseo: ML solo llega a los que buscan; con anuncios llegás a los que no sabían ============
export const C15: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, bump } = useFx();
  const prod = ease(2.6, 3.3);
  const prods = [<Desk key="d" size={150} />, <Shirt key="s" size={140} />, <LedBulb key="l" size={140} />];
  const pos = crowdPos(21, 7, 960, 640, 120, 140);
  const seekers = [3, 9, 15];
  const dim = lin(5.7, 6.3);
  const lightAt = (i: number) => 15.6 + ((1460 - pos[i][0]) / 920) * 5;
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 0.15, s: "pop2" }, { at: 0.3, s: "pop" }, { at: 2.6, s: "slide", vol: 0.4 },
    ...Array.from({ length: 7 }, (_, i): Cue => ({ at: 3.0 + i * 0.09, s: "pluck", vol: 0.5 })), { at: 5.7, s: "shrink", vol: 0.5 },
    { at: 7.6, s: "pop" }, { at: 8.0, s: "slide", vol: 0.4 }, { at: 13.2, s: "pop" }, { at: 15.5, s: "rise", vol: 0.5 },
    ...Array.from({ length: 6 }, (_, i): Cue => ({ at: 15.8 + i * 0.8, s: "pluck", vol: 0.5 })),
    ...T(p, [{ at: 6.6, s: "tick" }, { at: 12.5, s: "tick" }, { at: 18.6, s: "tick" }]),
  ];
  return (
    <Stage start={439.6} p={p} cues={cues}>
      {prods.map((el, i) => (
        <Place key={i} x={mix(720 + i * 240, 840 + i * 120, prod)} y={mix(500, 170, prod)} scale={at(i * 0.15, 12) * mix(1.3, 0.75, prod)}>
          {el}
        </Place>
      ))}
      {/* Mercado Libre alumbra solo a los que buscan */}
      {seekers.map((si, i) => (
        <Dash key={si} a={[260, 620]} b={pos[si]} p={lin(8.0 + i * 0.2, 8.6 + i * 0.2)} gap={90} color={WHITE} off={t * 40} w={4} />
      ))}
      <Place x={230} y={640} scale={at(7.6, 12)}>
        <ML size={170} logo={at(7.8, 12)} />
      </Place>
      {pos.map(([x, y], i) => {
        const seek = seekers.includes(i);
        const lit = seek ? 1 : lin(lightAt(i), lightAt(i) + 0.4);
        return (
          <Place key={i} x={x} y={y} scale={at(3.0 + (i % 7) * 0.09 + Math.floor(i / 7) * 0.05, 12) * (lit > 0.5 && !seek ? bump(lightAt(i) + 0.2, 0.15) : 1)}>
            <Gone g={seek ? 0 : dim * (1 - lit)}>
              <Person size={110} tone={lit > 0.5 ? "orange" : "white"} look={seek ? -0.5 : t > 13.2 ? 0.5 : 0} />
            </Gone>
          </Place>
        );
      })}
      {/* anuncios: ondas que llegan a los que no sabían */}
      {t > 15.3 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[0, 1, 2].map((i) => {
            const ph = ((t - 15.3) * 0.5 + i / 3) % 1;
            const r = 60 + ph * 980;
            return <circle key={i} cx={1690} cy={640} r={r} fill="none" stroke={ORANGE} strokeWidth={6 * (1 - ph) + 1} opacity={(1 - ph) * 0.9} />;
          })}
        </svg>
      )}
      <Place x={1690} y={640} scale={at(13.2, 12)}>
        <SocialIcon size={190} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={6.6} until={12.4} x={960} y={930} size={32}>
            Perdés <Hi>la mayoría</Hi>
          </Caption>
          <Caption start={12.5} until={18.4} x={960} y={930} size={30}>
            Mercado Libre: solo los que <Hi>ya buscan</Hi>
          </Caption>
          <Caption start={18.6} x={960} y={930} size={30}>
            Anuncios: los que <Hi>no sabían</Hi> que existía
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 16 · 7:41.7 · El anuncio: 8 h sentado → dolor de espalda → alternar parado y sentado → interés y compra ============
export const C16: React.FC<TxProps> = (p) => {
  const { at, lin, mix, ease, t, head, yes, shake } = useFx();
  const stand = lin(13.0, 13.6) - lin(14.0, 14.6) + lin(15.0, 15.6);
  const PX = 900;
  const leftOut = ease(16.2, 16.7);
  const painOn = t > 8.3 && t < 15.7;
  const pH = head([[0, 0], [1.5, 0.6], [3.4, 0.5], [6.4, 0, 12], [8.4, 0, 6, -10], [13.0, 0, 0], [16.4, 0.5], [21.0, 0.3]], { nod: yes(21.2, 0.8, 22) });
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 1.1, s: "pop2" }, { at: 2.3, s: "slide", vol: 0.4 }, { at: 4.6, s: "pop" }, { at: 8.3, s: "error", vol: 0.5 }, { at: 10.3, s: "pop" }, { at: 11.8, s: "error", vol: 0.4 },
    { at: 13.0, s: "rise", vol: 0.5 }, { at: 14.0, s: "shrink", vol: 0.4 }, { at: 15.0, s: "rise", vol: 0.5 }, { at: 15.8, s: "check" }, { at: 16.2, s: "whoosh", vol: 0.4 },
    { at: 21.0, s: "pop" }, { at: 22.4, s: "pop2" }, { at: 22.7, s: "coin" }, { at: 23.5, s: "pop" }, { at: 25.3, s: "error", vol: 0.5 },
    ...T(p, [{ at: 6.2, s: "tick" }, { at: 9.4, s: "tick" }, { at: 16.0, s: "tick" }, { at: 23.6, s: "tick" }, { at: 25.8, s: "tick" }]),
  ];
  return (
    <Stage start={461.7} p={p} cues={cues}>
      {/* el anuncio en el celular le habla a esta persona */}
      <Dash a={[1480, 430]} b={[PX + 60, 520]} p={lin(2.3, 2.9) * (1 - lin(20.6, 21.0))} gap={110} color={ORANGE} off={t * 40} />
      <Place x={1480} y={420} scale={at(1.1, 12)}>
        <SocialIcon size={200} />
      </Place>
      <Place x={PX} y={mix(690, 600, stand)} scale={at(0.0, 12)}>
        <Person size={330} {...pH} />
      </Place>
      <Place x={PX} y={790} scale={at(0.0, 12)}>
        <Desk size={340} lift={stand} />
      </Place>
      {painOn && (
        <Place x={PX + 110} y={mix(600, 510, stand)} scale={at(8.3, 10) * (0.9 + 0.1 * Math.abs(Math.sin(t * 9)))}>
          <Pain size={90} />
        </Place>
      )}
      <Place x={PX + 120} y={470} scale={at(15.8, 10) * (1 - lin(20.6, 20.9))}>
        <CheckCircle size={80} />
      </Place>
      {leftOut < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${-700 * leftOut}px)` }}>
          <Place x={420} y={360} scale={at(4.6, 11)}>
            <ClockIcon size={130} color={WHITE} />
          </Place>
          <Place x={420} y={720} scale={at(10.3, 11)}>
            <Chair size={150} />
          </Place>
          <Place x={420} y={720} scale={at(11.8, 10)}>
            <RedX size={110} />
          </Place>
        </div>
      )}
      {/* interés y compra */}
      <Place x={PX - 40} y={300} scale={at(21.0, 11)}>
        <Heart size={90} />
      </Place>
      <Place x={PX + 100} y={300} scale={at(22.4, 11)}>
        <Cart size={100} />
      </Place>
      <Place x={PX + 190} y={240} scale={at(22.7, 11)}>
        <Coin size={50} />
      </Place>
      {/* sin el anuncio no lo habría buscado en ML */}
      <Dash a={[PX - 160, 600]} b={[420, 600]} p={lin(23.7, 24.3)} gap={90} color={WHITE} off={t * 30} />
      <Place x={420} y={600} scale={at(23.5, 12)}>
        <Gone g={lin(24.8, 25.3)}>
          <ML size={170} logo={at(23.6, 12)} />
        </Gone>
      </Place>
      <Place x={420} y={600} scale={at(25.3, 10)}>
        <RedX size={100} />
      </Place>
      {tx(p) && (
        <>
          <Caption start={6.2} until={16.1} x={420} y={480} size={30}>
            <Hi>8 h</Hi> sentado
          </Caption>
          <Caption start={9.4} until={15.6} x={1190} y={620} size={30}>
            Dolor de <Hi>espalda</Hi>
          </Caption>
          <Caption start={16.0} until={23.4} x={PX} y={960} size={30}>
            Alternar <Hi>parado y sentado</Hi>
          </Caption>
          <Caption start={25.8} x={PX} y={960} size={30}>
            Sin el anuncio, <Hi>no lo buscaba</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 17 · 8:08.4 · Los que todavía no buscan son muchísimos más. Las marcas grandes ganan más con su web + anuncios ============
export const C17: React.FC<TxProps> = (p) => {
  const { at, lin, ease, t, focus } = useFx();
  const crowd = crowdPos(30, 6, 760, 560, 100, 110);
  const out1 = ease(7.6, 8.2);
  const BASE = 860;
  const mlH = 160 * lin(10.6, 11.2), webH = 430 * lin(12.5, 13.4);
  const out2 = ease(15.3, 15.9);
  const box = focus(17.4, 99, [960, 470], 1, 1.3, [960, 470]);
  const ring = [[560, 380], [460, 560], [560, 740], [1360, 380], [1460, 560], [1360, 740]];
  const cues: Cue[] = [
    ...Array.from({ length: 10 }, (_, i): Cue => ({ at: 2.4 + i * 0.28, s: "pluck", vol: 0.45 })), { at: 6.0, s: "pop" }, { at: 6.2, s: "pop2" }, { at: 6.4, s: "pop" },
    { at: 7.6, s: "shrink", vol: 0.5 }, { at: 8.6, s: "pop" }, { at: 10.6, s: "rise", vol: 0.4 }, { at: 12.5, s: "rise", vol: 0.6 }, { at: 14.8, s: "pop2" }, { at: 15.3, s: "shrink", vol: 0.5 },
    { at: 17.4, s: "pop" }, ...ring.map((_, i): Cue => ({ at: 18.6 + i * 0.1, s: "pluck", vol: 0.5 })), { at: 20.5, s: "pop2" },
    ...T(p, [{ at: 5.4, s: "tick" }, { at: 7.0, s: "tick" }, { at: 13.6, s: "tick" }, { at: 20.8, s: "tick" }]),
  ];
  return (
    <Stage start={488.4} p={p} cues={cues}>
      {out1 < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out1})`, transformOrigin: "960px 560px" }}>
          {crowd.map(([x, y], i) => (
            <Place key={i} x={x} y={y} scale={at(2.4 + i * 0.09, 12)}>
              <Person size={95} />
            </Place>
          ))}
          {[1380, 1480, 1580].map((x, i) => (
            <Place key={i} x={x} y={580} scale={at(6.0 + i * 0.2, 12)}>
              <Person size={150} tone="orange" look={-0.4} />
            </Place>
          ))}
          <Place x={1480} y={420} scale={at(6.6, 11)}>
            <Magnifier size={90} />
          </Place>
        </div>
      )}
      {t > 8.4 && out2 < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out2})`, transformOrigin: "960px 700px" }}>
          <Floor x0={560} x1={1360} y={BASE} p={lin(8.6, 9.1)} />
          <VBar cx={760} base={BASE} h={mlH} fill={GREYBAR} />
          <VBar cx={1160} base={BASE} h={webH} />
          <Place x={760} y={BASE - mlH - 80} scale={at(9.6, 12)}>
            <ML size={130} logo={at(9.8, 12)} />
          </Place>
          <Place x={1160} y={BASE - webH - 85} scale={at(11.9, 12)}>
            <BrowserIcon size={150} />
          </Place>
          <Place x={1380} y={BASE - webH + 60} scale={at(14.8, 11)}>
            <Megaphone size={130} />
          </Place>
        </div>
      )}
      {t > 17.2 && (
        <>
          <Place x={box.x} y={box.y} scale={box.scale}>
            <BoxIcon size={220} lit={1} />
          </Place>
          <Place x={1090} y={340} scale={at(17.8, 11)}>
            <Sparkle size={80} />
          </Place>
          {ring.map(([x, y], i) => (
            <Place key={i} x={x} y={y} scale={at(18.6 + i * 0.1, 12)}>
              <Person size={120} look={x < 960 ? 0.5 : -0.5} />
            </Place>
          ))}
          {ring.map(([x, y], i) => (
            <Place key={`q${i}`} x={x + (x < 960 ? -55 : 55)} y={y - 70} scale={at(19.3 + i * 0.08, 11)}>
              <Q size={50} />
            </Place>
          ))}
          <Place x={960} y={760} scale={at(20.5, 11)}>
            <Megaphone size={150} />
          </Place>
        </>
      )}
      {tx(p) && (
        <>
          <Caption start={5.4} until={7.5} x={760} y={930} size={30}>
            Todavía <Hi>no buscan</Hi>
          </Caption>
          <Caption start={7.0} until={7.5} x={1480} y={760} size={30}>
            Ya buscan
          </Caption>
          <Caption start={13.6} until={15.2} x={760} y={BASE + 50} size={30}>
            Mercado Libre
          </Caption>
          <Caption start={13.6} until={15.2} x={1160} y={BASE + 50} size={30}>
            <Hi>Web + anuncios</Hi>
          </Caption>
          <Caption start={20.8} x={960} y={940} size={30}>
            Producto <Hi>novedoso</Hi>: pesa todavía más
          </Caption>
        </>
      )}
    </Stage>
  );
};

// ============ 18 · 8:43.8 · Alumnos de Uruguay: primera venta en 24 h. Mercado Libre: USD 3.750 ============
export const BASE18 = 860, K18 = 520 / 18000;
export const C18: React.FC<TxProps> = (p) => {
  const { at, lin, ease, t, head } = useFx();
  const out = ease(3.6, 4.2);
  const mlH = 3750 * K18 * lin(5.6, 6.8);
  const aH = head([[0, 0.4], [1.0, 0], [2.0, 0.3, 0, 6]]);
  const bH = head([[0, -0.4], [1.0, 0], [2.0, -0.3, 0, -6]]);
  const cues: Cue[] = [
    { at: 0.0, s: "pop" }, { at: 0.1, s: "pop2" }, { at: 0.6, s: "pop" }, { at: 2.0, s: "coin" }, { at: 2.1, s: "ding" }, { at: 3.6, s: "shrink", vol: 0.5 },
    { at: 4.4, s: "slide", vol: 0.4 }, { at: 4.8, s: "pop" }, { at: 5.6, s: "rise", vol: 0.5 }, { at: 8.6, s: "pop2" },
    ...T(p, [{ at: 2.4, s: "tick" }, { at: 6.9, s: "tick" }, { at: 8.9, s: "tick" }]),
  ];
  return (
    <Stage start={523.8} p={p} cues={cues}>
      {out < 1 && (
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 - out})`, transformOrigin: "960px 540px" }}>
          <Place x={780} y={640} scale={at(0.0, 12)}>
            <Person size={280} tone="orange" {...aH} />
          </Place>
          <Place x={1140} y={640} scale={at(0.1, 12)}>
            <Person size={280} tone="orange" {...bH} />
          </Place>
          <Place x={960} y={320} scale={at(0.6, 11)}>
            <div style={{ position: "relative" }}>
              <TimerRing size={170} p={1 - lin(0.7, 1.9)} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Tag size={40}>24 h</Tag>
              </div>
            </div>
          </Place>
          <Place x={1110} y={250} scale={at(2.0, 10)}>
            <Coin size={70} />
          </Place>
        </div>
      )}
      {t > 4.3 && (
        <>
          <Floor x0={560} x1={1360} y={BASE18} p={lin(4.4, 4.9)} />
          <VBar cx={760} base={BASE18} h={mlH} fill={GREYBAR} />
          <Place x={760} y={BASE18 - mlH - 80} scale={at(4.8, 12)}>
            <ML size={130} logo={at(5.0, 12)} />
          </Place>
          <Place x={760 - 225} y={BASE18 - mlH + 10} scale={at(6.5, 11)}>
            <Num v={3750} p={lin(6.0, 6.8)} pre="USD " size={44} />
          </Place>
          <div style={{ position: "absolute", left: 1160 - 100, top: BASE18 - 520 * lin(8.6, 9.1), width: 200, height: 520 * lin(8.6, 9.1), borderRadius: "16px 16px 4px 4px", border: `5px dashed ${WHITE}`, boxSizing: "border-box" }} />
          <Place x={1160} y={BASE18 - 260} scale={at(8.8, 11)}>
            <Q size={90} />
          </Place>
        </>
      )}
      {tx(p) && (
        <>
          <Caption start={2.4} until={3.5} x={960} y={880} size={32}>
            Primera venta en <Hi>24 h</Hi>
          </Caption>
          <Caption start={6.9} x={760} y={BASE18 + 50} size={30}>
            Mercado Libre
          </Caption>
          <Caption start={8.9} x={1160} y={BASE18 + 50} size={30}>
            <Hi>Web</Hi>
          </Caption>
        </>
      )}
    </Stage>
  );
};
