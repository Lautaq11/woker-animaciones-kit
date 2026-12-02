// Stills de revisión (1/4 de 4K) ANTES de renderizar: mucho más barato que rendear y descubrir un choque.
// Uso: node tools/stills.mjs <prefijo> <carpeta salida> id:t1,t2,… id:…
//   ej: node tools/stills.mjs Y78 /tmp/st 01:1,3.5,7 02:2,9
// Ojo: al mirarlos ordenar por nombre = por tiempo (el tiempo va con ceros a la izquierda).
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [pfx, out, ...specs] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const sp of specs) {
  const [id, ts] = sp.split(":");
  const composition = await selectComposition({ serveUrl, id: `${pfx}-${id}`, inputProps: { text: true } });
  for (const tt of ts.split(",")) {
    const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(tt) * 60));
    await renderStill({ composition, serveUrl, frame, output: path.join(out, `${id}_${tt.padStart(5, "0")}.png`), scale: 0.25, inputProps: { text: true } });
  }
  console.log("ok", id);
}
