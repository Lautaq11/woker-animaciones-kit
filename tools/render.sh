#!/bin/zsh
# Render de las animaciones chroma de un video.
# Uso: tools/render.sh <carpeta en src> <prefijo> "<carpeta de salida>" [ids…]
#   ej: tools/render.sh ejemplo-2378 Y78 ~/Desktop/renders 01 02
# Sale por clip: NN_m-ss_nombre_animado_chroma.mp4 (con texto) + NN_m-ss_nombre_sfx_solo.wav
# (la versión sin texto ya NO se entrega; si alguna vez la piden: composición <prefijo>-NNSinTexto).
set -u
# Si Chrome se cae con "Target closed" / "icu_util Check failed": el proyecto está dentro de ~/Documents o ~/Desktop
# y macOS no deja que el Chrome de Remotion lea sus archivos. Clonar el repo en otra carpeta (ej. ~/woker-animaciones-kit)
# o apuntar a un Chrome fuera de ahí:  CHROME=/ruta/chrome-headless-shell tools/render.sh …
BR=(); [ -n "${CHROME:-}" ] && BR=(--browser-executable="$CHROME")
cd "${0:A:h}/.."
SRC=$1; PFX=$2; OUT=$3; shift 3
mkdir -p "$OUT"
B=.bundle
npx remotion bundle src/index.ts --out-dir=$B >/dev/null 2>&1 || { echo "falló el bundle (correr: npx tsc --noEmit)"; exit 1; }
python3 - "src/$SRC/clips.ts" "$@" > .render_list.txt <<'PY'
import re, sys
f, only = sys.argv[1], sys.argv[2:]
for m in re.finditer(r'\{ id: "(\d+)", name: "([^"]+)", start: ([\d.]+),', open(f).read()):
    if only and m.group(1) not in only: continue
    st = float(m.group(3)); print(f"{m.group(1)}|{m.group(1)}_{int(st//60)}-{int(st%60):02d}_{m.group(2)}")
PY
SECONDS=0
while IFS='|' read -r id base; do
  npx remotion render $B $PFX-$id "$OUT/${base}_animado_chroma.mp4" --codec=h264 --image-format=png --crf=12 --log=error "${BR[@]}" </dev/null || echo "FALLÓ $PFX-$id"
  npx remotion render $B $PFX-${id}Sfx "$OUT/${base}_sfx_solo.wav" --codec=wav --log=error "${BR[@]}" </dev/null || echo "FALLÓ $PFX-${id}Sfx"
  echo "ok $id (${SECONDS}s)"
done < .render_list.txt
echo LISTO
