# Kit de animaciones chroma · Woker

Animaciones explainer para los videos de YouTube de Woker, hechas con Remotion y Claude Code.
Fondo verde #00FF00, 4K 60 fps, SFX incluidos.

## Instalación (una vez)

1. Instalar [Node.js](https://nodejs.org) (LTS), ffmpeg (`brew install ffmpeg`) y [Claude Code](https://claude.com/claude-code).
2. Clonar este repo **fuera de `~/Documents` y `~/Desktop`**, por ejemplo en tu carpeta de usuario. Dentro de esas carpetas, macOS puede bloquear el Chrome que usa Remotion para renderizar.
   ```bash
   cd ~ && git clone <url-del-repo> woker-animaciones-kit && cd woker-animaciones-kit
   ```
3. `npm ci`
4. Para transcribir (Mac con chip Apple): `python3 -m pip install mlx-whisper`

## Uso

Abrí Claude Code dentro de la carpeta del repo y pedile, por ejemplo:

> Hacé las animaciones chroma del video 2390, el corte está en ~/Videos/2390/2390 _ Intro - Ds - Broll.mp4

Claude carga solo el skill **animaciones-woker** (`.claude/skills/animaciones-woker/SKILL.md`), que tiene todas las reglas de estilo y el flujo: transcribir → propuesta (espera tu OK) → código → stills → render.

- Previsualizar: `npm run dev` (Remotion Studio)
- Stills de revisión: `node tools/stills.mjs Y78 /tmp/st 01:1,3.5,7`
- Render: `tools/render.sh ejemplo-2378 Y78 ~/Desktop/renders 01 02`

## Qué hay adentro

| Carpeta | Qué es |
|---|---|
| `src/kit/` | El kit: `style.tsx` (Person, Title, Caption, Place…), `fx.tsx` (useFx con foco al centro y cabezas vivas, Pill, Num, Dash…), `icons*.tsx`, `tx.tsx`, `sfx.tsx`, `textfx.tsx` (RiseText) |
| `src/ejemplo-2378/` | Un video completo (27 clips) como referencia, con su voz en `public/v2378.m4a` |
| `public/fonts` | Montserrat (licencia SIL OFL) |
| `public/sfx` | SFX: Kenney Interface Sounds (CC0) + SFX de Remotion |
| `tools/` | render, stills y transcripción |
| `docs/` | Ejemplo de propuesta de animaciones |

Uso interno de Woker.
