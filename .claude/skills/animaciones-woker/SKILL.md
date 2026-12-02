---
name: animaciones-woker
description: Reglas y flujo para hacer las animaciones explainer CHROMA de los videos de YouTube de Woker (fondo verde #00FF00, Montserrat liviana, personitas grises/naranjas, SFX en cada movimiento, 4K 60 fps) con el kit Remotion de este repo. Usar SIEMPRE que pidan animaciones para un video de Woker, "animá este video", "hacé las animaciones chroma", "respetá las reglas de las animaciones", o pasen un corte/audio de un video para animar.
---

# Animaciones chroma de Woker

Son clips cortos (5–35 s) que el editor tira sobre la timeline de Premiere, keyea el verde y les suma glow/fondo en post. Todo lo de abajo son correcciones acumuladas del editor a lo largo de muchos videos: **no reintroducir nada de lo que figura como prohibido**.

El kit está en `src/kit/`, y `src/ejemplo-2378/` tiene un video completo hecho con todas las reglas (27 clips). **Antes de escribir un clip nuevo, leer 2 o 3 clips del ejemplo** (`ClipsA.tsx` C01 y C02 son buenos para arrancar) y copiar sus patrones.

## Flujo de trabajo

1. **Audio.** Recibís el corte del video (mp4 4K 60 o el audio). Copiá la voz a `public/vNNNN.m4a`:
   `ffmpeg -nostdin -i "<corte>.mp4" -vn -c:a aac -b:a 256k public/vNNNN.m4a`
2. **Transcribir** con timestamps por palabra: `python3 tools/transcribir.py "<corte>.mp4"` (usa mlx-whisper, large-v3-turbo, español). Deja `.txt` y `.json` al lado del corte.
3. **Propuesta y OK.** Escribí `NNNN - PROPUESTA animaciones.md` al lado del corte, con el formato de `docs/ejemplo-propuesta-2378.md`:
   - Salteá el hook y la presentación (hasta "Sin más, empecemos" o equivalente) y el cierre/CTA.
   - **No pisar** b-roll, tomas de stock, pantallas grabadas ni momentos en que muestra algo a cámara. Detectalos (detección de escenas / hoja de contacto cada ~2,5 s) y listalos.
   - Tabla: `# | tramo m:ss.s–m:ss.s | idea`. Una animación por idea, siguiendo lo que DICE la voz.
   - **Esperá el OK antes de animar.**
4. **Código.** Creá `src/vNNNN/` copiando la estructura del ejemplo:
   - `common.tsx`: `export const Stage = makeStage("vNNNN.m4a")` (de `../kit/fx`) + reexportar los helpers de `../kit/fx` + íconos propios del video.
   - `ClipsA/B/C.tsx`: un componente `CNN: React.FC<TxProps>` por clip.
   - `clips.ts`: `{ id: "01", name: "Nombre corto", start: <segundo en el corte>, dur: <duración> + HANDLE, C: C01 }`. `HANDLE` = 2 s de cola para el editor.
   - Registrarlo en `src/Root.tsx`: `{registrar("Y78", V2378_CLIPS)}`. El prefijo es `Y` + las 2 últimas cifras del número de video.
5. **Revisar con stills ANTES de renderizar** (sale mucho más barato que renderizar y descubrir un choque):
   `node tools/stills.mjs Y78 /tmp/st 01:1,3.5,7 02:2,9`. Miralos y corregí superposiciones, vacíos y textos encimados.
6. **Render:** `tools/render.sh vNNNN Y78 "<carpeta del video>/Renders Claude" [ids…]`. Por clip salen:
   - `NN_m-ss_nombre_animado_chroma.mp4` (con texto, voz incluida para sincronizar)
   - `NN_m-ss_nombre_sfx_solo.wav` (solo los SFX, para que el editor los reemplace por su banco si quiere)
   - **No se entrega versión sin texto**: todo va con texto.
7. Se corrige SOLO lo que pidan, re-renderizando únicamente esos ids.

## Formato técnico

- 3840×2160, 60 fps. Se diseña en **1920×1080** (el Stage escala ×2): todas las coordenadas del código están en 1920×1080.
- Render `--image-format=png --crf=12`, que ya viene en `render.sh` (con JPEG el degradé de las personitas hace banding).
- Fondo **#00FF00 plano**. **Sin glow** (el Stage ya anula `--wg/--og/--rg`), sin plate, sin fondo. La voz va solo para sincronizar.
- **Nunca verde en el arte** (se keyea). Estados apagados/inactivos en **sólido** con `Gone`/`GREYF` (grayscale + brightness), **nunca con opacidad**, porque la opacidad mezcla el verde y keyea mal. La opacidad se usa solo para entradas/salidas.

## Paleta y tipografía

- Naranja `ORANGE #FF8A00`, `ORANGE_DEEP #FF5A00`, degradé `grad`, blanco, rojo `RED` solo para lo negativo (✕, dolor, enojo). Excepciones semánticas permitidas: logo de Mercado Libre, etc.
- **Montserrat local** (`public/fonts`, `fontFamily` de `kit/style`). Escala LIVIANA:
  - Títulos (`Title`): Medium 500 blanco, palabra clave SemiBold 600 naranja con `<Hi>`.
  - Textos/captions (`Caption`): Regular 400 blanco, palabra clave Bold 700 naranja con `<Hi>`.
  - Detalles: Light 300.
  - **NUNCA ExtraBold ni Black.** Frases en minúscula normal, no TODO MAYÚSCULAS: `¿La <Hi>comisión</Hi> alta?`
- Hay dos estilos de texto y conviene **alternarlos entre clips** para dar variedad: `Title`/`Caption` (sube con resorte) y `RiseText` de `kit/textfx` (letra por letra: fundido y subida, una sola curva, el bloque se desliza a su lugar). Para verlo, abrir la composición `RiseText-Demo`.
- Los montos y números que son parte de la gráfica (USD 356, 19 %, 3.750) van con `Num`/`Tag`, y los números **cuentan desde ~75 % hasta el valor dicho**.

## Personitas (`Person` de `kit/style`)

- Proporciones EXACTAS del pictograma del editor (ya calcadas en `PERSON_BODY`). **No dibujar otras personas**: toda variante reusa `Person`.
- Gris con degradé propio en cabeza y cuerpo, con grano fino anti-banding.
- `tone="orange"` = **clientes, compradores, cualquier grupo/multitud**. Blanco/gris = dueños, empleados, el protagonista.
- La identidad se da SOLO con accesorios naranjas **"calzados"**: el gorro o casco cubre la mitad de arriba siguiendo la curva de la cabeza, nunca pegado encima. Se dibujan en coordenadas de cabeza (círculo (100,52) r46). Ya existen `HardHat`, `BossAcc`, `PhoneAcc`, `LongHair`, `ConicalHat`, `Glasses`, `DoctorAcc`, y `bodyAcc` para lo que no sigue a la cabeza (corbata). No agregar accesorios innecesarios.
- **Cabezas vivas:** las personitas miran a los lados, se miran entre ellas, asienten, niegan o reaccionan a lo que se mueve. Se hace con `head([[t, look, nod?, tilt?], …], { look: no(t), nod: yes(t) })` de `useFx` y se pasa `{...pH}` a `Person`.
- Si hay dos partes enfrentadas (vendedor ↔ proveedor), van en espejo.
- Diálogos: `SpeechBubble` con lo que dicen. Enojo: degradé rojo en la cabeza + leve `shake`.

## Movimiento: las reglas de oro

- **Foco al centro:** todo lo que se nombra aparece primero AL CENTRO y un poco más grande, y viaja con curva suave (~0,85 s) a su lugar en el esquema: `const S = focus(t0, go, [x, y], 1, 1.3)` → `<Place x={S.x} y={S.y} scale={S.scale}>`.
  - Si el centro ya está ocupado, entra en el centro del espacio LIBRE o directo en su lugar. **El foco nunca pasa por encima de algo ya ubicado.**
  - Para un elemento fijo que no viaja: `focus(t0, 99, to, 1, 1, to)` (si no pasás `from = to`, se queda en el centro).
  - **Filas de pasos / líneas de tiempo:** cada paso aparece EN SU LUGAR (`focus(t0, 99, to, 1, 1.25, to)`), nunca desde el centro.
- **Sincronía:** un elemento por golpe de voz, clavado a la palabra exacta (usar el `.json` de palabras). El `start` del Stage es el segundo del corte donde arranca el clip, y los tiempos dentro del clip son relativos a ese inicio.
- **Textos tarde, nunca encimados:** los captions entran SOLO cuando la gráfica ya llegó a su posición final. "Prefiero que lleguen tarde a que se superpongan." Los textos salen con fundido (`until=`), nunca desaparecen de golpe.
- **Presencia:** gráficas GRANDES y composiciones equilibradas al medio de la pantalla. Nada amontonado arriba, nada de media pantalla vacía. Cuando cambia la idea, sacar lo anterior y centrar lo nuevo.
- **Cinético:** los objetos salen de detrás de otros y viajan, laten cuando se les suma algo (`bump`), y nada aparece quieto en una esquina. Pop con rebote en las entradas (`at(t)` = spring).
- **Pasar cosas entre personas:** el objeto sale DE DETRÁS de quien da y viaja hasta esconderse DETRÁS de quien recibe (dibujarlo ANTES que la `Person` en el JSX). Nunca aparece o desaparece de la nada. Las ventas van a PERSONAS y la plata va a la bolsa.
- **Transformaciones causales y continuas:** si se separa una porción, es la porción real la que se separa, se achica y se convierte (ej.: `PieRest` + `PieWedge` → monedas). No se anima una mini copia del objeto.
- **Chistes visuales:** el accesorio vuela y se calza en la cabeza.
- **Cero saltos** de posición o escala: todo movimiento es continuo y los viajes arrancan y terminan en la posición exacta de reposo.
- Círculos que son círculos de verdad, con línea punteada en movimiento (`DashedRing`). Las líneas dejan aire alrededor de los objetos (`Dash` tiene `gap`) y nunca pasan por encima de un objeto.
- Cuando la voz habla de **Mercado Libre**: tienda con el logo de ML encima (`StoreIcon ml={…}` / `ML` del ejemplo).

## PROHIBIDO (el editor ya lo rechazó)

- Glow en el render chroma (lo pone el editor en post).
- **Cámara móvil** (paneos o zooms de cámara): el encuadre es FIJO.
- **Flotación** (objetos que se mecen solos).
- Motion blur.
- Pesos ExtraBold/Black y TEXTO EN MAYÚSCULAS.
- Opacidad para estados apagados, y verde en el arte.
- Objetos que aparecen o desaparecen sin escala ni fundido, y textos encimados a la gráfica.

## SFX en CADA movimiento

Banco en `public/sfx` (Kenney CC0 + SFX de Remotion), API en `kit/sfx.tsx`. Cada clip arma `const cues: Cue[] = [...]` con los MISMOS tiempos de la animación y lo pasa al Stage.
- `pop`/`pop2`: entrada con rebote · `whoosh`: objeto que viaja · `whip`: movimiento rápido o golpe · `slide`: algo que se desliza o un cambio de esquema · `coin`/`coin2`: plata que llega · `check`/`error`: ✓ / ✕ · `tick`: texto que entra · `rise`/`expand`/`shrink`: crece o se achica · `pluck`: detalle chico · `click`: clic · `ding`: logro grande.
- Los `tick` de texto van con `...T(p, [...])` para que respeten la prop `text`.
- Niveles: los SFX quedan por debajo de la voz (el volumen base del banco ya está calibrado; usar `vol` solo para ajustar).

## Pantallas grabadas ("animá esta pantalla")

Cuando el corte tiene una grabación de pantalla para animar, NO se recrea como tarjeta chroma: se usa la grabación REAL como pantalla 3D (tilt + perspectiva) a pantalla completa sobre fondo oscuro. Reglas:
- Arranca con la captura ENTERA y plana.
- El zoom solo sube o se mantiene y **nunca aleja**. Entre datos se desplaza, y si la página salta, la cámara salta con el contenido.
- Zoom máximo ≈1,9. Antes, limpiar la captura (`ffmpeg … -vf atadenoise,unsharp`).
- El resaltado es un marcador naranja claro que barre DETRÁS del texto (multiply), NO un recuadro con oscurecido.
- Sale como `_pantalla3D.mp4` + sfx, sin versión chroma.

## Checklist antes de entregar

- [ ] Stills revisados en los momentos clave de cada clip (entradas, el centro de cada idea, el final).
- [ ] Ningún texto encima de una gráfica, y ningún foco que pase por encima de algo ya ubicado.
- [ ] Pantalla llena y equilibrada, personitas que reaccionan, un SFX por movimiento.
- [ ] Nada verde, nada apagado con opacidad, sin glow, sin cámara, sin flotación.
- [ ] `npx tsc --noEmit` sin errores.
