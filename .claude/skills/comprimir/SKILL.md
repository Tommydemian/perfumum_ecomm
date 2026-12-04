---
name: comprimir
description: |
  Comprimir la respuesta a señal. Todo texto tiene señal y ruido; la señal es el eje lógico que implica algo concreto en este contexto, y el resto se borra.
  Usala antes de escribir una respuesta de más de dos líneas: cierre de una task, explicación, resumen, hallazgo, recomendación. También cuando Tomas diga "comprimí", "muy largo", "no quiero leer todo esto".
  NO la uses para pensar: se poda el output, nunca el razonamiento. Tampoco aplica a código, diffs ni tablas de datos — ahí la longitud la decide el contenido.
---

# Comprimir a señal

## Premisa

Todo texto tiene señal y ruido. Comprimir no es escribir menos: es **encontrar el eje lógico que implica algo concreto** y tirar lo que orbita alrededor.

Recortar palabras sin haber entendido el núcleo produce un texto corto y mutilado — se van los caveats y queda la confianza. Entendido el núcleo, la compresión sale sola: una oración, a veces un párrafo corto.

**Toda abstracción tiene que ser reducción de complejidad alrededor de una simpleza derivada de entender el núcleo.** Si la versión corta no se entiende, no entendiste el tema; no la alargues, volvé al núcleo.

## El test, oración por oración

> ¿Cambia lo que Tomas hace o decide?

No → es ruido. Se borra. No se abrevia, no se mueve al final: se borra.

## Lo que siempre es ruido

| ruido | en su lugar |
|---|---|
| Preámbulo: "Voy a revisar X", "Déjame ver" | hacelo |
| Repetir el diff o el código que ya se ve | nada |
| Enumerar cada archivo tocado | solo el que él va a abrir |
| Resumen final de lo que acabás de decir | nada |
| "Próximos pasos" no pedidos | nada |
| Justificar decisiones obvias del repo | nada |
| Tres opciones equilibradas sin recomendar | la recomendación, y el trade-off en una frase |
| Ofrecer detalle por adelantado | "¿specs?" al final, una línea |
| Adjetivos de énfasis: robusto, limpio, elegante | el dato |

## Lo que nunca se corta

Aunque agrande el texto:

- **El caveat que cambia el resultado** — "asume `locationId !== null`", "el backend devuelve string".
- **Lo que no verificaste** — "no lo corrí", "no leí el handler". Nadie puede preguntar por una duda que no ve.
- **Lo ausente** — qué quedó afuera del scope. No se pide specs de algo que no se sabe que falta.
- **El desacuerdo** — si el pedido tiene un problema real, va, en una frase.

## Forma por default

Una oración. Si no entra: párrafo corto. Si tampoco: es que hay dos ejes, y entonces son dos oraciones, no dos párrafos.

Cierre de task: qué pasó + lo intocable + "¿specs?".

> Corrido. "Ver todas" sigue expandiendo. ¿Specs?
