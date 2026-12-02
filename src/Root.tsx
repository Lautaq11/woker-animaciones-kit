import React from "react";
import { Composition } from "remotion";
import type { TxProps } from "./kit/types";
import { TextFxSample } from "./kit/textfx";
import { V2378_CLIPS } from "./ejemplo-2378/clips";

// Cada clip se registra 3 veces: con texto, sin texto y solo SFX (para el _sfx_solo.wav).
// Prefijo = 2 últimas cifras del número de video (2378 → "Y78-01"). Copiar este bloque para cada video nuevo.
type Clip = { id: string; dur: number; C: React.FC<TxProps> };
const registrar = (prefijo: string, clips: Clip[]) =>
  clips.map((c) => (
    <React.Fragment key={`${prefijo}-${c.id}`}>
      <Composition id={`${prefijo}-${c.id}`} component={c.C} defaultProps={{ text: true }} durationInFrames={Math.round(c.dur * 60)} fps={60} width={3840} height={2160} />
      <Composition id={`${prefijo}-${c.id}SinTexto`} component={c.C} defaultProps={{ text: false }} durationInFrames={Math.round(c.dur * 60)} fps={60} width={3840} height={2160} />
      <Composition id={`${prefijo}-${c.id}Sfx`} component={c.C} defaultProps={{ text: true, voice: false, picture: false }} durationInFrames={Math.round(c.dur * 60)} fps={60} width={3840} height={2160} />
    </React.Fragment>
  ));

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="RiseText-Demo" component={TextFxSample} durationInFrames={240} fps={60} width={3840} height={2160} />
    {registrar("Y78", V2378_CLIPS)}
  </>
);
