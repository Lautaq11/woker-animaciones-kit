import React from "react";
import { Audio, Sequence, random, staticFile, useVideoConfig } from "remotion";

// Banco de SFX (public/sfx). Kenney Interface Sounds (CC0) + SFX oficiales de Remotion.
// Cada tipo de movimiento tiene su sonido; el volumen base ya está pensado para ir por debajo de la voz.
export const SFX = {
  pop: { src: "sfx/pop.ogg", vol: 0.35 }, // aparición con rebote
  pop2: { src: "sfx/pop2.ogg", vol: 0.35 }, // variante de pop
  rise: { src: "sfx/rise.ogg", vol: 0.3 }, // algo que crece / sube
  pluck: { src: "sfx/pluck.ogg", vol: 0.25 }, // aparición chica (monedas, detalles)
  whoosh: { src: "sfx/whoosh.wav", vol: 0.32 }, // objeto que viaja
  whip: { src: "sfx/whip.wav", vol: 0.28 }, // movimiento rápido / golpe
  slide: { src: "sfx/slide.wav", vol: 0.3 }, // cámara / panel que se desliza
  coin: { src: "sfx/coin.ogg", vol: 0.22 }, // moneda que llega
  coin2: { src: "sfx/coin2.ogg", vol: 0.22 },
  check: { src: "sfx/check.ogg", vol: 0.25 }, // ✓ / logro
  error: { src: "sfx/error.ogg", vol: 0.25 }, // ✕ roja
  tick: { src: "sfx/tick.ogg", vol: 0.18 }, // texto que entra
  expand: { src: "sfx/expand.ogg", vol: 0.2 }, // algo que se agranda
  shrink: { src: "sfx/shrink.ogg", vol: 0.2 }, // algo que se achica / transforma
  click: { src: "sfx/click.wav", vol: 0.4 }, // clic de la mano
  ding: { src: "sfx/ding.wav", vol: 0.2 }, // logro grande
} as const;
export type SfxName = keyof typeof SFX;

// Una cue: sonido `s` en el segundo `at`. El tono varía levemente (determinístico) para que no suene repetido.
export type Cue = { at: number; s: SfxName; vol?: number; pitch?: number };

export const Sfx: React.FC<Cue & { seed?: string }> = ({ at, s, vol = 1, pitch, seed }) => {
  const { fps } = useVideoConfig();
  const rate = pitch ?? 0.94 + random(seed ?? `${s}-${at}`) * 0.12;
  return (
    <Sequence from={Math.max(0, Math.round(at * fps))} layout="none" name={`sfx:${s}`}>
      <Audio src={staticFile(SFX[s].src)} volume={SFX[s].vol * vol} playbackRate={rate} />
    </Sequence>
  );
};

export const SfxTrack: React.FC<{ cues: Cue[] }> = ({ cues }) => (
  <>
    {cues.map((c, i) => (
      <Sfx key={i} {...c} seed={`${c.s}-${c.at}-${i}`} />
    ))}
  </>
);
