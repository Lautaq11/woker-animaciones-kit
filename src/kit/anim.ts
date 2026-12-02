import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, easeInOut } from "./style";

// Atajos de tiempo en segundos para cada clip: t (segundos), at (rebote), lin (rampa), win (entra/sale), move (de A a B).
export const useAnim = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const at = (sec: number, damping = 12) =>
    spring({ frame: frame - Math.round(sec * fps), fps, config: { damping, stiffness: 170, mass: 0.8 } });
  const lin = (a: number, b: number) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: easeInOut });
  const win = (a: number, b: number, f = 0.3) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
  const mix = (a: number, b: number, p: number) => a + (b - a) * p;
  return { frame, fps, t, at, lin, win, mix };
};
