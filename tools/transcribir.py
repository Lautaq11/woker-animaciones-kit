#!/usr/bin/env python3
"""Transcribe la voz con timestamps por palabra (Mac con Apple Silicon).
Instalar una vez:  python3 -m pip install mlx-whisper   (y tener ffmpeg en el PATH)
Uso: python3 tools/transcribir.py "<video o audio>"
Deja al lado: "<nombre> - transcripcion.txt" (frases con [m:ss.s]) y ".json" (palabras con start/end)."""
import json, sys, os
import mlx_whisper

src = sys.argv[1]
r = mlx_whisper.transcribe(src, path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="es", word_timestamps=True)
base = os.path.splitext(src)[0]
fmt = lambda t: f"{int(t // 60)}:{t % 60:04.1f}"
with open(base + " - transcripcion.txt", "w") as f:
    for s in r["segments"]:
        f.write(f"[{fmt(s['start'])}–{fmt(s['end'])}] {s['text'].strip()}\n")
words = [{"w": w["word"].strip(), "start": round(w["start"], 2), "end": round(w["end"], 2)} for s in r["segments"] for w in s.get("words", [])]
json.dump(words, open(base + " - transcripcion.json", "w"), ensure_ascii=False, indent=0)
print("listo:", base + " - transcripcion.txt")
