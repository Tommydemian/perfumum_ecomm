---
name: senal
description: |
  Extraer la señal de un texto que YA existe. Todo texto es ~80% ruido: la señal es lo que cambia lo que el lector decide o hace. No es un resumen — un resumen conserva la proporción, la señal tira el 80%.
  Usala cuando Tomas diga "dame la señal", "señal/ruido", "qué tengo que saber yo", "¿y eso qué me cambia?"; y aplicala sola a lo que devuelve un subagent, un doc largo, un log o un reporte antes de pasárselo.
  NO es /comprimi: comprimi es cómo escribir una respuesta nueva; señal se aplica a un texto que ya está sobre la mesa y lo reduce a lo que el lector necesita saber. NO es /elemental: elemental reconstruye un mecanismo para verificarlo y puede terminar en "el código está mal".
---

# Señal

## Premisa

Un texto largo no es un texto con mucha información: es información envuelta en
el recorrido que hizo falta para conseguirla. El recorrido le sirvió a quien
escribió. Al que lee, no.

**La señal es del LECTOR, no del texto.** No es "lo más importante del tema": es
lo que, si faltara, haría que el lector decida o haga otra cosa. El mismo
párrafo es señal para uno y ruido para otro.

## El test, oración por oración

> Si esto no estuviera, ¿haría o decidiría algo distinto?

No → fuera. No se abrevia ni se manda al final: se borra.

## Lo que casi siempre es señal

- **Lo que te queda por decidir**, y que el que escribe no puede decidir solo. Va primero.
- **Lo que no se verificó**: qué no se corrió, qué no se leyó, qué se asumió.
- **El supuesto tuyo que resultó falso.** Es lo único que no podés deducir del resto.
- **El límite**: qué quedó afuera de lo que se hizo.

## Lo que casi siempre es ruido

| ruido | por qué |
|---|---|
| cómo se llegó al resultado | le sirvió al que buscó |
| lo que funcionó como esperabas | no cambia nada |
| inventario de archivos tocados | sale del diff |
| "N tests verdes" | sólo es señal si alguno falla |
| repetir lo que pediste | ya lo sabés |
| nombres internos del código | sólo si vas a abrir ese archivo |
| el patrón o la referencia que justifica la decisión | sólo si la decisión está abierta |

## Forma

Una a tres oraciones, sin encabezados ni bullets decorativos. Si hay una
decisión pendiente, es la primera.

La cuarta señal casi nunca es señal: es el ruido defendiéndose. Si de verdad hay
dos ejes, son dos oraciones, no dos párrafos.

## Si no hay señal, se dice

"Nada que decidas acá" es una respuesta válida y ahorra una lectura completa.
Inflar una conclusión para no entregar un texto corto es el fracaso de esta
skill.

## Lo único que no se corta aunque alargue

El caveat que cambia el resultado, lo que no se verificó y el desacuerdo real
con el pedido. Cuando se comprime de más, lo primero que se cae es "no lo corrí"
— y es justo lo que el lector no puede reponer por su cuenta.

## Ejemplo

Entrada (lo que se escribió):

> Implementé la autorización estructurada. Toqué `redactar.py`, `turno.py` y dos
> archivos de tests. La detección sigue siendo léxica porque falla hacia el lado
> seguro, y la plantilla autoriza su propio texto porque lo escribimos nosotros,
> que es el canon de Rasa. 193 tests verdes, ruff limpio. El límite es que la
> parte declarativa la sostiene el prompt y no el código.

Señal:

> El bot ya no puede decir "quedó registrado" cuando falló. Lo declarativo lo
> sostiene el prompt, no el código.
