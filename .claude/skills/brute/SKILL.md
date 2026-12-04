---
name: brute
description: |
  Decir un mecanismo como se lo contarías a alguien en el pasillo: sujeto, verbo, consecuencia. Sin jerga del repo, sin nombres de componentes, sin la cadena de causas intermedias.
  Usala cuando Tomas diga "no entiendo", "más simple", "brute", o cuando una explicación tuya necesitó un término del código para sostenerse. Es la forma de salida por defecto para contestar "¿por qué?".
  NO es /elemental (ese reconstruye con números para verificar) ni /comprimi (ese poda una respuesta ya escrita). Brute es una sola oración que una persona ajena al repo entiende a la primera.
---

# Brute

## La regla

Hay dos formas de decir lo mismo. Usá siempre la segunda.

**La primera:**

> MercadoLibre envía un webhook `product/cancelled` y la latencia del HTTP
> adyacente a X vuelve la respuesta del componente Y, que…

**La segunda:**

> MercadoLibre me manda una notificación y tardo en responder.

La primera describe el sistema. La segunda dice qué pasa. Son la misma
información; la segunda es la única que alguien que no vive adentro del repo
puede repetir.

## Cómo se arma

Tres partes, en este orden, y nada más:

1. **Quién hace qué.** Un sujeto real (MercadoLibre, el ecommerce, la
   vendedora, Tango) y un verbo de persona (manda, contesta, tarda, pierde).
2. **Qué pasa entonces.** La consecuencia directa, una sola.
3. **Y por eso.** Sólo si la pregunta era "¿por qué?": la decisión que sale
   de ahí, en una línea.

Ejemplo completo, para "¿por qué un cron y no procesar en el momento?":

> El ecommerce me manda un aviso de pago. Si le contesto "no pude", no lo
> vuelve a mandar nunca. Entonces le contesto "recibido" al instante y la
> orden la armo después, por mi cuenta.

## Lo que queda afuera

- Nombres de tablas, funciones, módulos, endpoints, columnas.
- Palabras que existen sólo adentro del repo: buzón, lector, staging, puente,
  baseline, espejo, resolve.
- La cadena intermedia. "A llama a B que escribe en C" no es la respuesta;
  la respuesta es lo que ve el que está afuera.
- Referencias a otros canales como argumento ("es el mismo patrón que ML").
  Si la oración no se sostiene sola, no está lista.

## El test

Leela en voz alta como si se la dijeras a Tami. Si tuviste que explicar una
palabra, no era brute.
