---
title: 'Tutor UEA: un tutor socrático que no regala las respuestas'
description: 'Cómo construí Tutor UEA: una PWA para estudiar cuatro materias con resumen interactivo, preguntas socráticas, pistas graduadas y repaso espaciado.'
pubDate: 2026-12-10
translationKey: tutor-uea
heroImage: '../../assets/tutor-uea-home.webp'
heroImageAlt: 'Pantalla de inicio de Tutor UEA con las cuatro materias de la semana y el progreso en Minería de Datos'
---

**TL;DR:** Tutor UEA es una PWA mobile-first para estudiar cuatro materias de la UEA con resumen interactivo, preguntas socráticas, pistas graduadas y repaso espaciado. No tiene backend: el progreso vive en tu navegador. Puedes probarla en [tutor-uea.pages.dev](https://tutor-uea.pages.dev/?utm_source=blog&utm_medium=post&utm_campaign=tutor-uea).

La usé para preparar la Semana 3. No es una herramienta oficial de la UEA: es un proyecto personal que construí para estudiar mejor y, de paso, entender qué hace que una app educativa sirva de verdad.

## El problema: leer no es entender

Cuando estudias cuatro materias a la vez, terminas con PDFs, videos y apuntes que se ven ordenados pero no se conectan. Lees una guía, miras el video del ingeniero, subrayas una diapositiva y al día siguiente no puedes explicar la idea sin volver a abrir el archivo. El momento incómodo es cuando alguien pregunta “¿y eso por qué es así?” y descubres que reconoces el término, pero no lo entiendes.

Un chatbot puede darte una respuesta en segundos, pero eso puede aumentar la sensación de entender sin pensar. Yo quería lo contrario: preguntas, espera y pistas, sin regalarme la conclusión. Así nació Tutor UEA.

## Qué es Tutor UEA

Es una web app mobile-first para las cuatro materias del bloque de la Semana 3:

- **Minería de Datos** — DIKW y la crítica de Tuomi, 7 tarjetas y 8 preguntas.
- **Redes Inalámbricas de Sensores** — IEEE 802.15.4, 2.4 GHz vs Sub-GHz, 7 tarjetas y 8 preguntas.
- **Ingeniería de Software** — metodologías tradicionales, 8 tarjetas y 8 preguntas.
- **Escalabilidad de Redes** — arquitectura lógico-funcional de WLAN, 9 tarjetas y 9 preguntas.

En total: **31 tarjetas interactivas, 33 preguntas socráticas y un glosario de 84 siglas** en inglés y español. Cualquier sigla del contenido se puede tocar para ver su nombre completo, su traducción y una explicación.

La app está pensada para el celular: se instala como PWA, funciona sin conexión una vez cargada y guarda el avance en el navegador. El botón para empezar está en la pantalla de inicio de cada materia.

## Cómo es una sesión

Cada materia se trabaja en cuatro fases:

1. **Resumen que se toca.** Tarjetas con comparadores, clasificaciones, líneas de tiempo y micro-preguntas. No son definiciones para memorizar: cada tarjeta termina con una decisión que tienes que tomar.
2. **Video o recursos del ingeniero.** Los videos se cargan solo al tocar la miniatura, con preguntas guía para mirarlos con una intención. Si la materia no tiene video propio, aparecen las lecturas y la grabación de clase.
3. **Diálogo socrático.** Una pregunta abierta, un cuadro de texto y pistas graduadas. El tutor no escribe la respuesta: te dice qué ideas ya cubriste, qué falta y te propone reformular.
4. **Cierre y repaso.** Un mapa de lo que dominas, lo que quedó flojo y cuándo vuelve a aparecer según la repetición espaciada.

La tercera fase es la que más cambió mi forma de estudiar. Escribí una respuesta incompleta sobre dato e información y la app no me dijo “mal”: me mostró que ya tenía la idea de “símbolo o registro aislado” y me pidió profundizar con una pista sobre números, unidades y lugar.

## El motor socrático: evaluar ideas, no respuestas literales

No hay un modelo de lenguaje detrás. Cada pregunta es un objeto JSON con un concepto, varias ideas clave, sinónimos, un mínimo de claves que debes cubrir y una escalera de pistas:

```json
{
  "concepto": "Dato vs información",
  "claves": [
    { "label": "símbolo o registro aislado", "sinonimos": ["símbolo", "registro", "dato aislado"] },
    { "label": "contexto: unidad, lugar, tiempo", "sinonimos": ["contexto", "unidad", "lugar", "fecha"] },
    { "label": "mensaje con significado", "sinonimos": ["significado", "mensaje", "interpreta"] }
  ],
  "minClaves": 2,
  "pistas": ["Piensa en un número suelto frente al mismo número con unidad y lugar."]
}
```

El evaluador normaliza el texto (sin tildes ni puntuación), busca los sinónimos y decide si la respuesta está completa, parcial o todavía no toca el tema:

```js
const text = norm(raw);
const matched = claves.filter((clave) => conceptHit(text, clave));
const status =
  matched.length >= minClaves ? 'complete'
  : matched.length > 0 ? 'partial'
  : 'none';
```

El feedback muestra las ideas que ya aparecieron como chips, añade la siguiente pista y nunca revela la respuesta completa. Si la respuesta está completa, devuelve una pregunta de seguimiento para profundizar; si es parcial, pide reformular; si no toca el tema, propone volver al resumen y buscar la relación causa-efecto.

![Pregunta socrática sobre dato e información con una respuesta parcial y una pista graduada](../../assets/tutor-uea-sesion.webp)

Ese enfoque es predecible, barato y privado, pero también limitado: dos personas pueden decir lo mismo con palabras distintas y el sistema puede no reconocerlas. Por eso los sinónimos se iteran con respuestas reales.

## El contenido también es código

Cada materia vive en su propio JSON: `mineria.json`, `redes.json`, `software.json` y `escalabilidad.json`. Un índice (`materias.json`) define el nombre, el color, el código, la duración y el total de tarjetas y preguntas. Los widgets del resumen también son datos: `comparador`, `flip`, `clasificar`, `ordenar`, `linea`, `capas` y `escala`.

Añadir una semana o una materia es más parecido a editar contenido que a programar una pantalla nueva: copiar un JSON, ajustar tema, resumen, videos, preguntas, cierre y recursos; sumarlo a `materias.json`; y actualizar la caché del service worker.

El glosario funciona parecido: las siglas del contenido se detectan y se vuelven enlaces; al tocarlas se abre una hoja con el nombre en inglés, la traducción y una explicación. No hay que mantener dos versiones del mismo término.

## Progreso, repaso y offline

El progreso se guarda en `localStorage`, sin cuentas ni servidor. Eso simplifica la app, pero también limita: `localhost` y la IP de tu celular son almacenes distintos y el avance no se sincroniza solo. Para compensar hay borrador de sesión, mapa de cobertura y respaldo exportable e importable. Las preguntas respondidas usan un SM-2 simplificado con intervalos de 1, 3, 7, 14, 30 y 60 días; si el dominio baja, vuelven al día siguiente.

El service worker guarda el shell y los datos para abrir sin conexión; YouTube y sus miniaturas siguen necesitando internet y se cargan solo al tocar. No hay backend que reciba tus respuestas: la única medición es analítica de tráfico sin cookies.

![Pantalla de progreso de Tutor UEA con cobertura por materia, preguntas respondidas y racha](../../assets/tutor-uea-progreso.webp)

## La parte técnica

Tutor UEA está hecha con HTML, CSS y JavaScript vanilla: sin framework, sin bundler y sin paso de build para desarrollar. Los datos son JSON, la persistencia es `localStorage`, el offline es un service worker y la publicación es un sitio estático en Cloudflare Pages. `build-dist.sh` genera `dist/` y quita los PDFs locales que no existen en el sitio público. El blog, en cambio, es Astro en Cloudflare Workers. Si el contenido y la lógica caben en el navegador, no hace falta un servidor.

Vanilla JS alcanza para este tamaño; la máquina de estados de la sesión ya es la parte más grande y, si crece, habría que separarla mejor.

## Lo que aprendí

- **El contenido es el producto.** La interfaz se resuelve en unos días; escribir 33 preguntas con claves, sinónimos y pistas que no revelen la respuesta toma mucho más.
- **Evaluar ideas es más difícil que evaluar respuestas exactas.** Los sinónimos ayudan, pero el tutor debe invitar a reformular en vez de castigar una respuesta correcta con otras palabras.
- **Las pistas son la pedagogía.** Una pista graduada mantiene el esfuerzo; la respuesta completa lo apaga. La app no da la respuesta ni cuando insistes tres veces: te da una pista más fuerte.
- **Local-first simplifica, pero limita.** Sin backend no hay cuentas ni costos de servidor; a cambio, el progreso es por navegador y el respaldo se vuelve una función de primera clase.
- **Nombrar también es diseño.** La app se llamaba Sofía; migrar las claves de `localStorage` evitó borrar el progreso al cambiar de nombre.

## Límites y siguientes pasos

Tutor UEA es una primera rebanada: solo cubre la Semana 3 de cuatro materias. El evaluador es heurístico y reconoce solo las ideas que le enseñamos a reconocer. El progreso es local y no se sincroniza; YouTube requiere conexión y el código aún no tiene un repositorio público.

Lo siguiente es ampliar el contenido, mejorar los sinónimos con respuestas reales de compañeros y explorar telemetría anónima con un panel privado para el docente. También quiero medir si la gente vuelve al repaso, no solo si abre la app una vez.

## Pruébalo

La app está en [tutor-uea.pages.dev](https://tutor-uea.pages.dev/?utm_source=blog&utm_medium=post&utm_campaign=tutor-uea). Es mobile-first, así que ábrela desde el celular y, si te sirve, agrégala a la pantalla de inicio. Si estudias en la UEA y quieres que agregue otra materia, o si encuentras una respuesta válida que el tutor no reconoce, escríbeme por [LinkedIn](https://www.linkedin.com/in/johncuevadev/) o [GitHub](https://github.com/ueaenjoyer). Ese feedback es justo lo que necesita un tutor socrático para dejar de ser un experimento.

Si te interesa el otro lado de mis proyectos, también documenté el [agente documental de huella de carbono](/blog/agente-documental-huella-carbono/) y puedes ver el resto en [proyectos](/proyectos/).
