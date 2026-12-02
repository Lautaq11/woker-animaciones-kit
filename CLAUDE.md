# Kit de animaciones chroma de Woker

Este repo es para hacer las animaciones chroma de los videos de YouTube de Woker.
Para cualquier pedido de animaciones, seguí SIEMPRE el skill `animaciones-woker` (`.claude/skills/animaciones-woker/SKILL.md`): tiene las reglas de estilo, que no son negociables, y el flujo de trabajo.

- Coordenadas en 1920×1080 (el Stage escala ×2 a 4K).
- Cada video nuevo va en su propia carpeta `src/vNNNN/` y se registra en `src/Root.tsx` con `registrar("Y" + 2 últimas cifras, CLIPS)`.
- No modificar `src/kit/` para un video puntual: los íconos propios de un video van en su `common.tsx`. Si algo del kit tiene un bug o le falta algo general, se cambia en el kit, cuidando de no romper `src/ejemplo-2378`.
- Antes de renderizar: `npx tsc --noEmit` y stills (`node tools/stills.mjs`).
