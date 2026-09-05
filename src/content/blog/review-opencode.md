---
title: 'OpenCode review: el agente de código más accesible que he probado'
description: 'Mi review de OpenCode: qué es, cómo se compara con Claude Code, Kiro y Gemini CLI, cuánto cuesta y si sus modelos gratuitos valen la pena.'
pubDate: 2026-09-05
heroImage: '../../assets/opencode-tui.webp'
---

Probar agentes de código puede salir caro antes de descubrir cuál encaja contigo. Después de usar OpenCode en mis proyectos, mi conclusión es clara: **es el agente de código más accesible que he probado**, sobre todo si quieres comparar modelos sin depender de un único proveedor.

No es perfecto. Los créditos se terminan si haces sesiones largas, pero sus modelos gratuitos me han resultado capaces para tareas sencillas. Esa combinación hace que OpenCode sea un buen punto de entrada a herramientas como Claude Code, Kiro y Gemini CLI.

> **Resumen rápido**
> - OpenCode es un agente open source para terminal, escritorio e IDE.
> - Permite conectar proveedores y cambiar de modelo desde la misma interfaz.
> - Sus modelos gratuitos funcionan bien para tareas pequeñas y de bajo riesgo.
> - OpenCode Go cuesta actualmente `$10 al mes`; sus límites dependen del modelo.
> - Con [mi enlace de referido](https://opencode.ai/go?ref=EPBRYTM97V), ambos podemos recibir `$5` de crédito si te suscribes a Go, según la oferta vigente.

## ¿Qué es un agente de código como OpenCode?

Un agente de código no es solo autocompletado ni un chatbot. Lee el repositorio, decide qué archivos necesita, usa herramientas para inspeccionar o modificar el proyecto y solicita permisos antes de ejecutar acciones sensibles.

OpenCode funciona principalmente desde la terminal, aunque también ofrece aplicación de escritorio y extensión para IDE. Según su documentación, es compatible con más de 75 proveedores de modelos. El número puede cambiar, pero la ventaja es estable: puedes cambiar de modelo sin cambiar de interfaz.

## Mi experiencia usando OpenCode

### La accesibilidad es su mayor ventaja

OpenCode me parece más fácil de probar que otras alternativas. Puedes comenzar con modelos gratuitos, conectar un proveedor distinto y aprender el flujo sin contratar varias suscripciones desde el primer día.

Lo uso para explicar errores, revisar componentes, generar funciones pequeñas, escribir tests básicos y revisar cambios antes de hacer commit. Para una migración delicada o una arquitectura completa, no confiaría en ningún modelo sin revisar cada línea.

### Los modelos gratuitos son útiles, con límites

Los modelos gratuitos me han sorprendido para bien en tareas sencillas. No siempre producen una solución final, pero suelen dar un punto de partida útil y ahorran tiempo en trabajo repetitivo.

![Interfaz TUI de OpenCode mostrando un agente de código trabajando desde la terminal](../../assets/opencode-tui.webp)

*Captura oficial de OpenCode. Fuente: [documentación de OpenCode](https://opencode.ai/).* 

<!-- CAPTURA 1: guarda tu captura del selector de modelos (/models) como
     src/assets/review-opencode-models.png y descomenta la línea siguiente
![Selector de modelos /models de OpenCode con la lista de modelos disponibles](../../assets/review-opencode-models.png)
-->

El catálogo gratuito y sus límites pueden cambiar. Conviene verlo como una puerta de entrada, no como una garantía permanente.

### El coste real está en iterar

Esta es la parte menos cómoda: **casi me he acabado todos los créditos**. Una tarea puede implicar leer archivos, ejecutar comandos, corregir un error y volver a intentarlo. No siempre hay una sola llamada al modelo.

Por eso el consumo depende de tres cosas: el modelo elegido, el tamaño del contexto y el número de iteraciones. Para tareas pequeñas uso una opción gratuita o económica; para cambios complejos prefiero un modelo más capaz y reviso el diff con cuidado.

<!-- CAPTURA 2: guarda tu captura de una sesión real como
     src/assets/review-opencode-sesion.png y descomenta la línea siguiente
![Sesión real de trabajo en OpenCode con el agente editando archivos en la terminal](../../assets/review-opencode-sesion.png)
-->

## OpenCode frente a Claude Code, Kiro y Gemini CLI

No hay un ganador universal. La diferencia práctica está en el flujo que prefieres:

<div class="compare" role="list" aria-label="Comparativa de agentes de código">
<div class="compare__item compare__item--pick" role="listitem">
<h3>OpenCode <span class="compare__pick">Mi elección</span></h3>
<p>Flexibilidad de proveedores y modelos gratuitos. Para probar opciones y controlar el coste.</p>
</div>
<div class="compare__item" role="listitem">
<h3>Claude Code</h3>
<p>Integración con modelos de Anthropic. Para quien ya usa Claude y prefiere ese ecosistema.</p>
</div>
<div class="compare__item" role="listitem">
<h3>Kiro</h3>
<p>Desarrollo guiado por especificaciones. Para quien prefiere convertir ideas en requisitos y pasos.</p>
</div>
<div class="compare__item" role="listitem">
<h3>Gemini CLI</h3>
<p>Integración con Google y uso desde la terminal. Para quien ya utiliza Gemini o servicios de Google.</p>
</div>
</div>

No es un benchmark. Para comparar de verdad, ejecuta la misma tarea pequeña en dos herramientas y revisa tres cosas: calidad del cambio, consumo y trabajo de verificación.

## Cómo funciona y cómo empezar

El ciclo de trabajo es sencillo:

1. Describes la tarea y das el contexto necesario.
2. El modelo decide qué archivos o comandos necesita.
3. OpenCode propone o ejecuta cambios según tus permisos.
4. Revisas el diff y ejecutas las pruebas.

La documentación oficial muestra esta instalación con Node.js:

```bash
npm install -g opencode-ai
cd mi-proyecto
opencode
```

Dentro de la interfaz puedes usar `/connect` para añadir un proveedor y `/init` para generar un `AGENTS.md` con el contexto del repositorio. Empieza con una tarea reversible, limita el alcance y nunca entregues secretos, tokens o archivos `.env`.

## ¿Vale la pena OpenCode Go?

OpenCode Go cuesta actualmente `$10 al mes` y ofrece acceso a una selección de modelos de código. Es opcional: puedes probar OpenCode y usar modelos gratuitos sin contratarlo.

Para mí tiene sentido si usas agentes con frecuencia y quieres una cuota predecible. Si solo haces consultas ocasionales, los modelos gratuitos pueden ser suficientes. Revisa siempre la página oficial porque los modelos, límites y precios cambian.

### Mi enlace de referido

Transparencia: es un enlace de referido. Si te registras, te suscribes a Go y la oferta sigue vigente, ambos recibimos `$5` de crédito de uso. No es dinero en efectivo ni cambia el precio de la suscripción.

> **Invita a un amigo y recibe `$5` de crédito**
> 
> Si un amigo se registra y se suscribe a OpenCode Go mediante [mi enlace de referido](https://opencode.ai/go?ref=EPBRYTM97V), los dos reciben `$5` de crédito, según la oferta vigente.

<!-- CAPTURA 3: guarda tu captura de la página de OpenCode Go como
     src/assets/review-opencode-go.png y descomenta la línea siguiente
![Página de suscripción de OpenCode Go mostrando su precio y límites de uso](../../assets/review-opencode-go.png)
-->

## Veredicto

Recomiendo OpenCode como primera herramienta para explorar agentes de código. No porque sea perfecto, sino porque permite empezar barato, probar modelos distintos y mantener el control sobre cada cambio.

Si necesitas límites muy predecibles, soporte empresarial o resultados consistentes en cambios complejos, revisa con cuidado el proveedor y el modelo concreto. Para aprender, experimentar y resolver tareas pequeñas, OpenCode ofrece mucho por poco.

## Preguntas frecuentes

### ¿OpenCode es gratis?

La herramienta open source puede usarse sin una suscripción de OpenCode. El coste depende del proveedor y del modelo. También hay modelos gratuitos, aunque su disponibilidad puede cambiar.

### ¿OpenCode es mejor que Claude Code?

No para todos. OpenCode destaca por cambiar de proveedor y modelo; Claude Code puede encajar mejor si ya utilizas Anthropic y prefieres ese flujo.

### ¿Cuánto cuesta OpenCode Go?

Actualmente cuesta `$10 al mes`, con límites que dependen del modelo. Confirma el precio vigente en la documentación oficial.

## Fuentes

- [OpenCode](https://opencode.ai/)
- [Documentación oficial](https://opencode.ai/docs/)
- [Modelos y proveedores](https://opencode.ai/docs/models/)
- [OpenCode Go](https://opencode.ai/docs/go/)
- [Repositorio en GitHub](https://github.com/anomalyco/opencode)
