---
title: 'Cómo construí un agente documental para calcular la huella de carbono de una empresa'
description: 'Una planilla de luz bien leída, un modelo de visión, validaciones aritméticas y un cálculo en código: así pasé de “una página con IA” a un agente documental que genera dashboard y PDF con trazabilidad.'
pubDate: 2026-12-09
lang: es
translationKey: agente-documental-huella-carbono
heroImageAlt: 'Dashboard de resultados: huella total, Alcance 1, Alcance 2 y serie mensual con datos sintéticos'
heroImage: '../../assets/agente-huella-dashboard.webp'
---

Una empresa pequeña rara vez guarda su consumo de energía en una sola hoja limpia. La información está repartida entre planillas de luz, facturas de diésel, gasolina o GLP, fotos, escaneados, documentos de Word, archivos XML y hojas de Excel.

Empecé pensando en “una página con IA”. Después entendí que el producto real es otro: un **agente documental con interfaz**. No un chatbot que conversa, sino un asistente que lee documentos, valida lo que encontró, explica qué va a entrar al cálculo y espera confirmación humana.

```text
Documento
  → extracción
  → validación determinista
  → revisión humana
  → cálculo de emisiones
  → dashboard desglosado + informe PDF
```

La regla que sostiene todo es simple: **el modelo propone datos, el código valida y calcula, y una persona confirma**.

## Qué hace hoy la demo

La aplicación acepta planillas de electricidad, facturas de combustible, fotos y escaneados, registros en Excel, documentos de Word y facturas XML del SRI.

De cada documento extrae tipo de actividad, período, cantidades, unidades, lecturas cuando existen, emisor y fecha de emisión. Una persona compara la vista previa con los campos extraídos antes de que algo entre a los resultados.

El flujo final quedó separado en dos decisiones:

1. Revisar cada documento y pulsar **Guardar y confirmar revisión**.
2. Una sola vez en el paso de resultados, pulsar **Calcular huella**.

Guardar la revisión no calcula todavía. El cálculo por lote solo incluye documentos revisados, no duplica si lo repites y, si después editas un documento ya calculado, ese documento vuelve a revisión y su consumo anterior sale hasta recalcular.

El entregable es un dashboard interactivo y un informe PDF descargable con total Alcance 1 + Alcance 2, desglose electricidad versus combustibles, serie mensual, desglose por combustible, factores utilizados y trazabilidad desde cada resultado hasta su documento fuente.

![Dashboard de resultados con huella total, Alcance 1, Alcance 2, serie mensual y descarga del informe PDF](../../assets/agente-huella-dashboard.webp)

*Dashboard con datos sintéticos: huella total, desglose por alcance y serie mensual. El PDF se genera desde los mismos consumos confirmados.*

## Lección 1: el layout importa más que el texto plano

Mi fallo más instructivo vino de una planilla eléctrica cuyo PDF tenía capa de texto. Un parser que leía solo ese texto produjo el tipo de documento incorrecto, un emisor equivocado, fechas invertidas y ningún consumo eléctrico.

El dato sí estaba ahí. El problema era que el orden del texto extraído no coincide con el orden visual de lectura: las etiquetas, columnas, encabezados y avisos de recaudación de terceros pueden quedar lejos de su sección lógica.

Cuando la misma página se envió como imagen completa a un modelo de visión, la extracción fue exacta:

- **770 kWh**
- Lecturas **71.582 → 72.352**
- Período correcto: del **10-03-2021 al 09-04-2021**
- Emisión correcta y emisor correcto

![Revisión de una planilla de luz sintética con vista previa, contexto, campos extraídos y botón de revisión](../../assets/agente-huella-revision.webp)

*Revisión con una planilla sintética: el agente clasifica, muestra la evidencia y deja la confirmación en manos de la persona.*

Una segunda planilla, de otra distribuidora y con consumo **0 kWh**, también quedó correctamente como electricidad —no como combustible— con lecturas 222 → 222.

La lección no es “usar siempre visión”. Es esta:

> Usar parsers exactos para datos ya estructurados, visión para documentos visuales y código determinista para validar y calcular.

Excel, XML y Word nativo se leen directo, sin gastar tokens. PDF y fotos usan visión primero cuando hay un proveedor configurado. El parser visual determinista queda solo como respaldo local, no como ruta principal.

## Lección 2: electricidad y combustible son alternativas

Uno de los primeros errores fue conceptual. El clasificador de contexto trataba electricidad y combustible como si ambos tuvieran que aparecer en cada documento. En la práctica decía, en esencia: “hay electricidad, pero falta la cantidad de combustible”.

Eso está mal:

- Una planilla de luz pertenece al **Alcance 2** y no necesita combustible.
- Una factura de diésel, gasolina o GLP pertenece al **Alcance 1** y no necesita electricidad.
- Una planilla con consumo cero sigue siendo una planilla eléctrica; simplemente aporta **0 kWh**.

Codifiqué esa regla en el prompt y en el posprocesamiento determinista. La inferencia de actividad ahora exige evidencia de cantidad/unidad para combustible, de modo que una palabra suelta o una clave JSON no pueda convertir una factura eléctrica en factura de combustible.

## Lección 3: la aritmética debe poder contradecir a la prosa

Un modelo puede escribir un resumen convincente y aun así poblar mal un campo. Vi que un modelo de visión local leyó **29** —el número de días facturados— como kWh, aunque las lecturas eran 222 → 222.

Por eso, después de extraer, valido:

- Lectura actual menos lectura anterior debe coincidir con el kWh cuando ambos están presentes.
- El inicio del período no puede ser posterior al fin del período.
- La fecha de emisión debe ser válida y no confundirse con el vencimiento.
- El kWh debe ser mayor o igual a cero.
- Un combustible necesita tipo, cantidad, unidad y período.
- El tipo de documento debe concordar con la evidencia y los campos extraídos.

Si las lecturas y el kWh no coinciden, el documento queda en revisión con una advertencia clara. No lo “arreglo” inventando el consumo: lo dejo visible para que lo corrija una persona o lo lea mejor el proveedor de visión.

## Proveedores: local primero, nube cuando ayuda

El backend esconde los proveedores detrás de una sola interfaz:

- **Mock** para pruebas deterministas de punta a punta.
- **Ollama local** para desarrollo offline y respaldo.
- **Cloudflare Workers AI** para visión de página completa cuando está configurado.

En mi prueba en vivo con **Llama 4 Scout** de Cloudflare, tres documentos sintéticos y dos ejemplos reales anonimizados se extrajeron correctamente en aproximadamente **3,4–4,9 segundos** cada uno. El uso observado fue de unas **79 Neurons por documento**, alrededor de **$0,00087 USD equivalentes** en esa prueba.

Son mediciones de esta demo, no una promesa de precios. Los catálogos y tarifas cambian, así que los modelos y costos deben revalidarse antes de producción.

La privacidad importa más que el modelo: los tokens viven solo en el entorno del backend, los documentos reales de clientes solo deberían enviarse a un proveedor en la nube con autorización, y una demo pública debe estar supervisada o con tope diario de llamadas.

## Factores: Ecuador primero, cálculo en código

La demo calcula así:

```text
Emisiones = dato de actividad × factor de emisión
```

Para electricidad de la red ecuatoriana usa el factor CENACE 2024 de **0,1616 tCO₂e/MWh**. Los factores de diésel, gasolina y GLP se derivan de valores por defecto del IPCC donde no se utiliza un factor local.

El modelo nunca calcula emisiones. Solo devuelve cantidades como kWh, galones, litros, kilogramos o cilindros. El código normaliza unidades y aplica factores versionados.

El resultado es un inventario preliminar de una empresa demo. No es una certificación ni prueba por sí solo el cumplimiento del programa nacional ecuatoriano de carbono neutro.

## Lo que sigue

Los próximos pasos no son “agregar un chatbot”. Son:

1. Soporte multipágina con evidencia por página.
2. Evidencia por campo o cuadros delimitadores en la revisión.
3. Un conjunto dorado más grande de varias distribuidoras y estaciones de combustible de Ecuador.
4. Endurecimiento de producción: PostgreSQL, almacenamiento, autenticación, cuotas y observabilidad.
5. Recién después, un asistente RAG con herramientas seguras de base de datos y citas para preguntas como “¿por qué esta factura quedó excluida?”.

Ese orden importa. Un agente documental confiable primero necesita extracción, validación y cálculos correctos. La conversación mejora la interfaz; no sustituye datos correctos.

Si quieres replicar la idea, empieza por una sola planilla difícil, una salida JSON estricta, validaciones aritméticas y revisión humana. Cuando eso funcione de forma repetible, recién ahí el dashboard y el PDF dejan de ser una maqueta y se convierten en un entregable creíble.
