---
title: 'HyperFrames: de HTML a MP4, el editor de video open source que está en tendencia'
description: 'HeyGen liberó HyperFrames (Apache 2.0): escribes HTML y sale un MP4 determinista. Lo probé en una PC con 4 GB de VRAM: demos, tiempos y límites.'
pubDate: 2026-12-19
heroImage: '../../assets/hyperframes-write-html.webp'
heroImageAlt: 'Fotograma del video de prueba hecho con HyperFrames: la frase WRITE HTML junto a un editor de código con index.html'
---

**TL;DR:** HyperFrames es un proyecto open source de HeyGen (licencia Apache 2.0) que convierte composiciones hechas en HTML, CSS y JavaScript en videos MP4 deterministas usando Chrome headless y FFmpeg. Volvió a GitHub Trending en diciembre de 2026 y ya supera las 110 000 estrellas. Lo instalé en mi PC con Linux y una NVIDIA T600 de 4 GB: rendericé cuatro videos de prueba (un intro de 12 s, un lyric video vertical de 28,7 s y un promo de 20 s) en menos de 21 segundos cada uno. Sirve muchísimo para motion graphics, captions y videos para agentes; no reemplaza a un modelo generativo para escenas realistas.

Que un repositorio de video llegue a GitHub Trending no es raro. Lo raro es que lo haga con esta idea: **un video no es una línea de tiempo binaria, es un archivo `index.html`**. HyperFrames, el proyecto de código abierto de HeyGen, apuesta justamente a eso: si los agentes de código ya escriben HTML mejor que cualquier otro formato, ¿por qué no escribir también el video en HTML?

En diciembre de 2026 el repositorio volvió a la lista de tendencias, esta vez con más de 2 700 estrellas en un solo día y alrededor de 110 500 estrellas totales al 19 de diciembre (los números cambian rápido; los tomo del repositorio en la fecha de publicación). Pero como suelo hacer en este blog, no me quedé con el anuncio: lo instalé y lo usé.

## Qué es HyperFrames (y qué no es)

Según su [README](https://github.com/heygen-com/hyperframes), HyperFrames se presenta como “el editor de video open source: crea, edita, rehaz”. Por debajo es un framework que toma HTML, CSS, JavaScript, medios y animaciones “seekables” y los renderiza a MP4 de forma determinista: el mismo HTML produce los mismos fotogramas, siempre.

Eso lo acerca más a [Remotion](https://www.remotion.dev) que a Sora, Veo o Kling. No imagina una escena: la **ejecuta**. Cada elemento tiene un `data-start` y una duración; el motor abre Chrome headless, busca cada fotograma, lo captura y FFmpeg lo codifica en H.264. La animación puede venir de GSAP, CSS, Lottie, Three.js, Anime.js, la Web Animations API o tu propio adaptador.

Hay cuatro formas de usarlo, siempre según el README vigente:

- **HyperFrames Studio en el navegador**, sin instalar nada, con cuenta gratuita de HeyGen.
- **La app de Studio** para Mac, Windows y Linux.
- **La CLI o tu agente de código** (Claude Code, Codex, Cursor, Gemini CLI) con las skills del proyecto.
- **Un conector en Claude, ChatGPT o Grok** (en beta; en ChatGPT requiere planes Business, Enterprise o Edu).

El plan gratuito de Studio incluye el agente y hasta 20 000 créditos una vez para cuentas web nuevas; el plan Pro cuesta 25 USD al mes e incluye modelos de video, imagen, voz y música. La parte open source, en cambio, es Apache 2.0 y no cobra por render. Esa separación —núcleo libre en tu máquina, producto hospedado opcional— es la misma jugada que están haciendo varias herramientas de IA en 2026.

## Por qué está en tendencia

La razón técnica es sencilla: **los agentes ya saben escribir HTML**. Un agente que tiene que producir un video en After Effects o en un editor con línea de tiempo tiene que pelear con una interfaz; uno que escribe HTML, CSS y GSAP está en su terreno. HyperFrames no exige React ni un paso de build: un `index.html` se puede abrir en el navegador y se renderiza igual.

La razón de producto también ayuda: en 2026 la generación de video con IA se volvió cara y difícil de controlar al fotograma. Para un video de lanzamiento, un gráfico animado o unas captions, un modelo generativo te da una escena bonita pero no te garantiza que el título aparezca exactamente en el segundo 3,0. HyperFrames resuelve eso con código, y encima es gratis por render.

<div class="compare" role="list" aria-label="Comparativa entre HyperFrames, Remotion y modelos generativos de video">
<div class="compare__item compare__item--pick" role="listitem">
<h3>HyperFrames <span class="compare__pick">Lo que probé</span></h3>
<p>HTML + CSS + animación seekable. Sin build, Apache 2.0, pensado para agentes y render local. Ideal para motion graphics, datos, captions y promos.</p>
</div>
<div class="compare__item" role="listitem">
<h3>Remotion</h3>
<p>React + bundler. Ecosistema más maduro y Lambda propio. Buena opción si tu equipo ya vive en React y quiere esa integración.</p>
</div>
<div class="compare__item" role="listitem">
<h3>Video generativo (Sora, Veo, Kling)</h3>
<p>Imagina escenas realistas que no puedes grabar. No es determinista ni barato, y no sirve para controlar un texto al fotograma.</p>
</div>
</div>

## Cómo funciona por dentro

Una composición es un HTML con atributos de tiempo. Este es el ejemplo mínimo del README, adaptado:

```html
<div id="stage" data-composition-id="launch" data-start="0" data-width="1920" data-height="1080">
  <video class="clip" data-start="0" data-duration="6" data-track-index="0" src="intro.mp4" muted playsinline></video>

  <h1 id="title" class="clip" data-start="1" data-duration="4" data-track-index="1">Launch day</h1>

  <audio data-start="0" data-duration="6" data-track-index="2" data-volume="0.5" src="music.wav"></audio>

  <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.from("#title", { opacity: 0, y: 40, duration: 0.8 }, 1);
    window.__timelines = window.__timelines || {};
    window.__timelines.launch = tl;
  </script>
</div>
```

Las reglas que importan: cada elemento con tiempo lleva `data-start` y una duración, los visuales usan `class="clip"` y la línea de tiempo raíz se registra pausada en `window.__timelines`. Nada de `Date.now()` ni `Math.random()`: el render tiene que ser reproducible. Si eso te suena a contrato de agente, es porque lo es: las skills de HyperFrames enseñan exactamente ese contrato para que un modelo no escriba HTML que parezca bonito pero no se pueda renderizar.

## Mis pruebas en esta máquina

El entorno: Linux, Intel i5-11400H de 12 hilos, 19,3 GB de RAM, una NVIDIA T600 de 4 GB de VRAM, Node 24.21.0, FFmpeg 8.1.3 y la CLI de HyperFrames **0.10.46** (ya estaba disponible la 0.10.52). El `hyperframes doctor` descargó y detectó su propio Chrome headless (versión 158) y pasó los chequeos obligatorios; los opcionales que faltaban eran TTS local (Kokoro) y música local (MusicGen), que no hacen falta para renderizar.

El flujo básico es este:

```bash
npx hyperframes init mi-video
cd mi-video
npx hyperframes preview   # editor/preview en el navegador
npx hyperframes check     # lint + runtime + layout + movimiento + contraste
npx hyperframes render    # MP4 en renders/
```

Requisitos oficiales: Node 22.19 o superior y FFmpeg. En mi caso no cloné el repositorio ni instalé Bun ni Git LFS: solo la CLI global y las skills para el agente.

### Los cuatro videos que rendericé

| Proyecto | Formato | Duración | Peso | Render |
| --- | --- | --- | --- | --- |
| `mi-video` (prueba inicial) | 1920×1080 · 30 fps · H.264 | 10 s | 28 KB | ~4 s con GPU |
| `demo-reunion` (intro) | 1920×1080 · 30 fps · H.264 | 12 s | 2,5 MB | 9,9 s (`--workers 2 --quality draft`) |
| `demo-musica` (lyric video) | 1080×1920 · 30 fps · H.264 + AAC | 28,7 s | 10,8 MB | 20,9 s (`--workers 4 --quality looks`) |
| `apuestas-demo` (promo social) | 1080×1920 · 30 fps · H.264 | 20 s | 5,6 MB | 16,5 s (`--workers 4 --quality looks`) |

Los cuatro son videos distintos, hechos para probar caminos distintos del framework. Esto es lo que encontré en cada uno.

### 1. Intro de 12 segundos: HTML puro con GSAP

El primero fue un intro de cuatro escenas —“Write HTML”, “Render video”, “HTML in. MP4 out.” y el cierre de HyperFrames— con GSAP local y variables editables de título y color de acento. `hyperframes check` dio **0 errores**; el único aviso de lint era que las cuatro escenas vivían en un solo `index.html` y convenía partirlas en subcomposiciones. El render con `nice -n 10` y `--workers 2 --quality draft` tardó **9,9 segundos** y consumió entre 1 y 1,5 GB de RAM extra.

![Cuatro fotogramas del video de presentación de HyperFrames: Write HTML, Render video, HTML in MP4 out y el cierre con el logotipo](../../assets/hyperframes-demo-reunion.webp)

*Fotogramas del intro de 12 s renderizado localmente con HyperFrames.*

### 2. Lyric video vertical de 28,7 segundos, con audio real

El segundo fue el experimento más completo: un video vertical para TikTok/Reels/Shorts con una canción de 28,7 segundos. HyperFrames detectó el tempo (**123 BPM**, 4/4) y las secciones A/B/C/D con `hyperframes audio`; transcribí la letra con **Whisper large-v3 en español** (probé también medium y Parakeet, y los descarté por peor texto o peores tiempos) y obtuve 40 palabras con timestamps.

La parte visual se dibuja en un canvas: 40 barras de ecualizador espejadas calculadas de la FFT real del audio, 861 fotogramas a 30 fps, bandas logarítmicas de 45 Hz a 11 kHz. La letra aparece palabra por palabra, siete líneas cronometradas a los timestamps. El render final salió a **−11,9 LUFS integrados y −1,4 dBTP de pico real, sin clipping**. `hyperframes check` volvió a dar 0 errores, 1 aviso (el archivo tiene 369 líneas), 0 problemas de layout y **49/49 comprobaciones de contraste WCAG AA**.

![Seis fotogramas del lyric video vertical con barras de ecualizador en verde y cian y la letra resaltada palabra por palabra](../../assets/hyperframes-demo-musica.webp)

*Seis momentos del lyric video de 28,7 s: el ecualizador se calcula con la FFT real de la pista.*

### 3. Promo social de 20 segundos desde una captura

El tercero partió de una captura de un cupón deportivo que usé solo como referencia: la tarjeta se recreó al 100 % en HTML, CSS y SVG, sin incrustar el JPEG. El video dura 20 segundos, es mudo a propósito y está ritmado a 120 BPM (10 compases) con sugerencias de efectos de sonido en un JSON aparte. El render con `--workers 4 --quality looks` tardó **16,5 segundos**; el check dio 0 errores y el único aviso esperado fue `film_silent` por ser un video sin audio.

![Ocho fotogramas de la promoción vertical de apuestas con la tarjeta azul y las selecciones apareciendo una por una](../../assets/hyperframes-demo-apuestas.webp)

*Ocho fotogramas de la promo de 20 s: la interfaz se reconstruyó en HTML/CSS/SVG a partir de una imagen de referencia.*

## Lo que me gustó

- **El modelo mental es limpio.** Si sabes HTML y CSS, ya sabes la mitad. No hay que aprender un formato propietario ni un paso de build.
- **Es rápido en hardware modesto.** Con una GPU de 4 GB y un i5 de hace un par de generaciones, un video vertical de 28 segundos salió en 21 segundos. No probé el render sin GPU, así que no puedo prometer que en una máquina sin aceleración sea igual de veloz.
- **El chequeo ayuda de verdad.** `hyperframes check` revisa runtime, layout, movimiento, contraste WCAG AA y audio. No garantiza que el video sea bonito —eso sigue dependiendo de tu criterio— pero sí atrapa errores tontos antes de gastar tiempo renderizando.
- **Pensado para agentes.** Las skills, las reglas de determinismo y la CLI no interactiva hacen que un agente pueda iterar sin que se rompa el render.

## Lo que no me convenció (y lo que conviene saber)

- **La telemetría viene activada por defecto.** En mi instalación estaba `enabled`, con 66 comandos rastreados. Se desactiva con `hyperframes telemetry disable` o con `HYPERFRAMES_NO_TELEMETRY=1` / `DO_NOT_TRACK=1`. Para un proyecto open source y local, lo habría dejado opt-in.
- **El renderer es una cosa; el editor, otra.** El núcleo Apache 2.0 es gratis, pero Studio, los modelos de imagen/voz/música y varias skills avanzadas (rehacer un video, muestrear estilos, traer Figma) viven en la capa de producto con plan gratuito limitado y Pro de 25 USD al mes. Para código y CLI no pagas por render; para el flujo “describí un video y edítalo en la app” conviene leer los límites vigentes.
- **Archivos grandes, avisos de lint.** Un solo HTML con muchas escenas se vuelve difícil de leer; el propio linter te sugiere partirlo en subcomposiciones. Para proyectos serios conviene hacerlo desde el inicio.
- **Depende de Chrome headless + FFmpeg.** La CLI descarga su propio Chrome, y `doctor` avisa si faltan componentes opcionales. No es “instalar y olvidarse”: la primera vez hay que revisar el entorno.
- **No es un generador de video.** Si necesitas una escena realista, gente, naturaleza o cámara, HyperFrames no compite con los modelos generativos. Compite con After Effects para motion graphics controlado por código.
- **Los números cambian.** Las estrellas, los planes y los precios del README se mueven cada semana; lo que no cambió en mis pruebas es el modelo: HTML entra, MP4 sale, mismo resultado si repites el input.

## ¿Cuándo usarlo?

Si haces contenido para redes, gráficos animados, videos de datos, captions, covers de podcasts o videos de lanzamiento para tus proyectos, HyperFrames es una alternativa seria y gratuita que corre en tu máquina. Si además usas agentes de código, encaja casi sin fricción: le pides un video, el agente escribe HTML, corre `check`, mira fotogramas y renderiza.

No lo usaría para editar footage complejo con actor, para cine ni para escenas fotorrealistas. Tampoco cambiaría Remotion por HyperFrames si mi equipo ya tiene una infraestructura madura en React y Lambda; ahí la decisión pesa más por ecosistema que por licencia.

Para mí, lo más interesante de HyperFrames es la tendencia que representa: el video como código versionable, reproducible y revisable en un diff. Puedes guardar un video en Git, pedirle a un agente que cambie un título y ver exactamente qué cambió. Que HeyGen haya abierto el motor y que medio GitHub lo esté probando en el mismo mes dice bastante sobre hacia dónde va la creación de contenido programático en 2026.

## Enlaces

- [Repositorio en GitHub](https://github.com/heygen-com/hyperframes) (Apache 2.0)
- [Documentación](https://hyperframes.heygen.com/introduction)
- [HyperFrames Studio](https://hyperframes.studio/)
- [Guía rápida](https://hyperframes.heygen.com/quickstart)

¿Lo probaste? Si encontraste algún truco para renderizar sin GPU o para escribir composiciones más limpias con tu agente, cuéntame por [LinkedIn](https://www.linkedin.com/in/johncuevadev/) o [GitHub](https://github.com/ueaenjoyer). Y si te interesa el otro lado de este blog, también escribí sobre [OpenCode](/blog/review-opencode/) y sobre el [agente documental de huella de carbono](/blog/agente-documental-huella-carbono/).
