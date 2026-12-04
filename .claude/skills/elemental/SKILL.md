---
name: elemental
description: |
  Bajar un mecanismo a su forma elemental para VERIFICARLO, no para explicarlo: números concretos, un paso por vez, y una sola oración sin jerga que diga qué pregunta contesta. Esa oración es un test del código — si el código contesta otra pregunta, está mal aunque la suite pase.
  Usala antes de dar por cerrado cualquier mecanismo nuevo (una regla de sincronización, un clasificador, una invariante, un guard), cuando Tomas diga "no entiendo", "hablame simple", "simplificá", "¿cuál es la lógica subyacente?", o cuando una explicación necesitó jerga del repo para sostenerse.
  NO es /comprimi: comprimi poda el output; elemental reconstruye el núcleo y puede terminar en "el código está mal". No la uses para acortar un texto que ya es correcto.
---

# Elemental

## Premisa

La gran mayoría de las cosas son infinitamente más simples de como se narran.
Cuando un mecanismo no se puede decir en una línea sin jerga, no es que falte
explicación: es que contesta la pregunta equivocada, y la jerga es lo que lo
esconde.

Dos versiones del compare-and-set del push a TN pasaron la suite en verde el
mismo día y las dos estaban mal. Comparaban números ("¿TN tiene lo último que
vi?", "¿lo último que escribí?"). La oración real era otra: **"¿lo que TN cambió
lo explican órdenes que MYLOS ya recibió?"** Mirando sólo el número, una venta y
una edición a mano son idénticas —8 → 7 es lo mismo en las dos—; sólo las
órdenes las distinguen. Eso no se veía en el código. Se vio en la oración.

## El método, en orden

1. **Números concretos, sin variables.** "TN 7, MYLOS 7. TN vende 1 → TN 6."
   Nunca "x", nunca "el valor anterior".
2. **Un paso por mensaje.** Cada paso termina en "¿hasta acá bien?" y se espera
   la respuesta. No se adelantan tres pasos.
3. **En cada paso, la lógica subyacente en UNA oración sin jerga del repo.** No
   "el baseline es el espejo" sino "¿hubo una venta que explique la
   diferencia?". Si la oración necesita un término del código, no está lista.
4. **Confrontar la oración con el código.** ¿El código contesta exactamente esa
   pregunta? Si contesta otra —aunque se le parezca, aunque los tests pasen—
   el código está mal. Decirlo en ese momento, sin esperar a "verificar más".
5. **Recién después, codear.** La oración y el ejemplo con números se escriben
   antes que la función, y quedan en el docstring.

## Señales de que hace falta

- Una explicación que sólo cierra con "baseline", "espejo", "en vuelo",
  "reconcile" u otra palabra que existe sólo dentro del repo.
- Dos casos que "se ven iguales" desde los datos que el mecanismo mira.
- Tomas pregunta "¿cuál es la lógica subyacente?" o "¿esto qué significa?".
- Una segunda versión de lo mismo en el mismo día.

## Lo que NO es

- No es un resumen ni una simplificación del texto. Puede terminar más largo
  que la versión con jerga, si eso es lo que hace falta para que no quede duda.
- No es /comprimi. Comprimi poda salida; elemental reconstruye núcleo.
- No reemplaza medir. Después de la oración, si el dato está a una query, se
  corre la query.

## Forma de salida

Pasos numerados con números concretos → la oración → el veredicto sobre el
código ("contesta esa pregunta" / "contesta otra: está mal, y acá está el caso
que lo rompe"). Sin adjetivos.
