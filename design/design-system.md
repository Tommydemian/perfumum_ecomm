# PERFUMUMBUE · Sistema de diseño

Extraído del prototipo navegable (`PERFUMUMBUE_Prototipo_Compartible.html`, revisión del 12/11/2026) y normalizado para implementarlo en Next + Tailwind v4 + shadcn. Los tokens viven en `app/globals.css` (bloque `@theme`), que es la única fuente de verdad. Los assets originales del prototipo están en `assets/`; los que usa la app, en `public/`.

Lo que dice "prototipo" es lo que había. Lo que dice "sistema" es la regla que adoptamos. Donde cambié algo, está marcado.

---

## 1. Carácter

Una tienda de perfumería con tono editorial, no de marketplace. Se lee en cuatro decisiones del prototipo:

- **Fondo papel, no blanco.** Todo vive sobre `#faf8f3`. El blanco puro aparece solo dentro de un `select`.
- **Esquinas rectas.** Ningún botón, card ni diálogo tiene radio. Las únicas curvas son pastillas: chips de filtro, botón de WhatsApp y el contador de la bolsa.
- **Casi sin sombras.** Una sola sombra en todo el sitio, en el botón flotante de WhatsApp. La profundidad se hace con superficies tintadas y bordes de 1px.
- **Un solo acento.** El vino `#663d39` aparece en tres lugares y nada más: el ítem activo del menú, el hover del botón primario y las etiquetas sobre imágenes. Todo lo demás es tinta sobre papel.

Regla para lo que venga: si una pantalla nueva necesita un segundo color de acento, una sombra o un borde redondeado en una card, está saliendo del sistema.

---

## 2. Color

### Paleta base (5 colores, salen del `:root` del prototipo)

| Token | Hex | Uso |
|---|---|---|
| `ink` | `#24251f` | Texto principal, botón primario, fondo del footer |
| `wine` | `#663d39` | Acento único |
| `paper` | `#faf8f3` | Fondo de página y de diálogos |
| `line` | `#dcd8ce` | Bordes de 1px, divisores, celdas de tabla |
| `muted` | `#6d6d62` | Texto secundario, captions, metadatos |

Más uno que el prototipo usa cuatro veces sin nombrarlo:

| `ink-soft` | `#55584d` | Párrafos largos sobre superficies tintadas (hero, bloque de recargas) |

### Superficies tintadas

El prototipo usa 11 hexadecimales distintos para fondos beige que son indistinguibles a simple vista (`#efeee5`, `#efeee7`, `#eeeae1`, `#eeede7`, `#edece6`, `#e8e8df`, `#eae8de`, `#e9e8df`, `#e8e6dd`, `#e6e8de`, `#ddd8ca`). Los consolido en cinco escalones:

| Token | Hex | Reemplaza a | Uso |
|---|---|---|---|
| `surface-1` | `#efeee5` | `#efeee7` `#eeeae1` | Copy del hero, estado vacío, buscador móvil |
| `surface-2` | `#eeede7` | `#edece6` | Fondo de fotos de producto y categoría, card "destino" |
| `surface-3` | `#e8e8df` | `#eae8de` `#e9e8df` `#e8e6dd` | Barra de beneficios, contador, avisos, hover del botón outline |
| `surface-4` | `#e6e8de` | | Bloque de recargas |
| `surface-deep` | `#ddd8ca` | | Placeholder detrás de la foto del hero |

### Oscuros

| Token | Hex | Uso |
|---|---|---|
| `ink-2` | `#20201e` | Bloque negro detrás del logo en el header |
| `olive` | `#34382e` | Barra superior de utilidad |
| `on-ink` | `#eeeee5` | Texto sobre fondos oscuros |
| `on-ink-muted` | `#b9bcb0` | Letra chica sobre fondos oscuros |
| `scrim` | `#181d18` al 67% | Backdrop de los diálogos |

### Bordes y estados

| Token | Hex | Uso |
|---|---|---|
| `line-strong` | `#95988b` | Subrayado del buscador, borde de WhatsApp, divisores de los pasos (consolida `#999d8d`, `#bbbeb1`) |
| `focus` | `#966f47` | Anillo de foco: 3px sólido, offset 4px. Es un cobre cálido, distinto del vino a propósito |
| `error` | `#8a2929` | Mensajes de validación |

### Contraste

- `ink` sobre `paper`: 14.6:1. Pasa todo.
- `muted` sobre `paper`: 4.9:1. Pasa AA para texto normal, pero sobre `surface-2` cae a 4.5:1, justo en el límite. Pero el prototipo lo usa a 9–11px, donde el margen es poco. En el sistema, `muted` no baja de 11px.
- `on-ink-muted` sobre `ink`: 8.0:1. Bien.
- Texto blanco sobre `wine`: 9.2:1. Bien.

---

## 3. Tipografía

### Familias

Dos familias, con roles fijos:

- **Serif para todo lo que es título o nombre.** H1, H2, H3, nombre de producto, numerales de los pasos, y el único botón serif (el de la caption del hero). Peso siempre 400. Nunca bold.
- **Sans para todo lo demás.** Cuerpo, botones, navegación, etiquetas, metadatos.

El prototipo usaba Georgia y Arial porque era un HTML suelto. **Decisión tomada (04/12/2026):** Playfair Display (peso 400) para la serif y Montserrat para la sans, elegidas por Tomas a partir de una referencia visual, cargadas con `next/font` y expuestas como `font-serif` y `font-sans`.

### Jerarquía

El prototipo tiene 24 tamaños distintos de `font-size`. Los colapso en 12 niveles con nombre. Cada nivel fija familia, tamaño, interlineado y tracking juntos, así nadie los combina a mano.

**Display y títulos (serif, 400)**

| Nivel | Tamaño | Interlineado | Tracking | Dónde |
|---|---|---|---|---|
| `display` | fluido 46–79px | 1.1 | -0.01em | H1 del hero. En desktop el prototipo lo fija en 58px |
| `h2` | 38px | 1.15 | 0 | Títulos de sección, bloque de recargas |
| `h2-sm` | 30px | 1.15 | 0 | Títulos de diálogo, H2 en móvil |
| `h3` | 23px | 1.2 | 0 | Nombre de producto, numerales 01/02/03 |
| `h4` | 19px | 1.25 | 0 | Título de card de categoría, botón serif de la caption |

Los títulos van con tracking neutro. Playfair es una Didone: si se aprieta, las finas se pegan. El aire editorial lo da el contraste de trazo, no el tracking.

**Cuerpo (sans)**

| Nivel | Tamaño | Interlineado | Dónde |
|---|---|---|---|
| `body-lg` | 15px | 1.7 | Párrafo del hero |
| `body` | 15px | 1.5 | Base del documento |
| `body-sm` | 13px | 1.5 | Descripciones, input de búsqueda, ficha de producto |
| `ui` | 12px | 1.3 | Botones, navegación, links de texto, tablas, filas del carrito |
| `meta` | 11px | 1.4 | Subtítulo de card, herramientas del catálogo, avisos |
| `micro` | 10px | 1.4 | Eyebrows, quick links, letra chica del footer |
| `tag` | 9px | 1 | Etiqueta vino sobre imagen de categoría. 10px en móvil |

**Etiquetas en mayúscula**

El prototipo tiene un patrón fuerte: texto chico, mayúsculas, tracking abierto, bold. Es el "eyebrow" que antecede a cada H2 y el "kind" arriba del nombre de producto.

| Token | Tracking | Aplica a |
|---|---|---|
| `tracking-label` | 0.2em | Eyebrow (10px bold) |
| `tracking-label-sm` | 0.13em | Tipo de producto (10px), tag (9px) |
| `tracking-label-xs` | 0.08em | Badge sobre foto (10px) |

Regla: una etiqueta en mayúscula nunca va sin tracking, y nunca supera los 10px. Si necesita ser más grande, no es etiqueta, es título.

### Observación sobre los tamaños chicos

El prototipo bajaba a 9, 8 y hasta 7px en móvil. Decisión tomada: **piso de 10px en móvil**. El nivel `nano` (9px) desapareció y pasó a `micro`; `tag` queda en 9px solo en desktop y sube a 10px en pantallas chicas.

---

## 4. Espaciado

### Grilla

El prototipo usa valores arbitrarios: 7, 9, 13, 17, 19, 21, 23, 31, 45px. Son los números de alguien ajustando a ojo. Los redondeo a una grilla de 4px, que es la que Tailwind trae por defecto. 21 → 20, 19 → 20, 23 → 24, 31 → 32, 45 → 48. Visualmente no cambia nada; lo que cambia es que todo el proyecto comparte una sola escala.

### Ritmo vertical de la página

| Qué | Desktop | Móvil |
|---|---|---|
| Padding vertical de sección | 52px | 32px |
| Gutter horizontal | 4% del viewport | 16px |
| Ancho máximo del contenido | 1440px | |
| Espacio bajo el título de sección | 28px | 22px |
| Eyebrow → título | 12px (dentro de section-head), 20px (en hero) | 14px |
| Título → párrafo | 22px | |
| Párrafo → botones | 26px | 20px |

### Grillas

| Grilla | Columnas | Gap |
|---|---|---|
| Categorías | 5 → 2 en móvil | 18px → 24px vertical / 12px horizontal |
| Productos | 4 → 2 en móvil | 24px → 25px vertical / 12px horizontal |
| Hero | 2 iguales → 1 | 0 |
| Recargas | 1.5fr 1fr 1fr → 2 | 30px → 15px |
| Ficha de producto | 2 iguales → 1 | 30px → 5px |

### Interior de componentes

| Componente | Padding |
|---|---|
| Botón | 14px 20px, alto mínimo 46px (44px móvil) |
| Chip de filtro | 9px 19px |
| Tag sobre imagen | 6px 8px |
| Badge sobre foto | 5px 10px |
| Aviso (notice) | 12px |
| Celda de tabla | 12px |
| Diálogo | 40px (35px 20px móvil) |
| Caption del hero | 16px 20px |
| Card destino | 35px |
| Fila del carrito | 20px vertical, borde inferior |

---

## 5. Forma, borde, sombra, movimiento

- **Radio:** 0 por defecto. `pill` (9999px) solo para chips de filtro, botón flotante de WhatsApp y contador de la bolsa.
- **Bordes:** siempre 1px. `line` para lo estructural, `ink` para el botón outline, `line-strong` para lo que necesita verse un poco más.
- **Sombra:** una, `shadow-float`, `0 3px 14px` negro al 7%. Solo para elementos flotantes sobre el contenido.
- **Movimiento:** una transición, `transform 300ms`, para el zoom de 1.05 en imágenes al hover. Nada más se anima.
- **Foco:** anillo de 3px color `focus` con 4px de separación. Se ve en todo lo interactivo, sin excepciones.

---

## 6. Imagen

Dos tratamientos, y conviene no mezclarlos:

- **Packshot.** Producto recortado sobre fondo `surface-2`, con `object-fit: contain` y `mix-blend-mode: multiply`. El multiply hace que el fondo blanco de la foto original desaparezca contra el beige. Así se ven los productos, las categorías de producto y la ficha.
- **Lifestyle.** Foto ambientada, `object-fit: cover`, sin blend. Así se ven el hero y las categorías de "Difusores" y "Cuidado personal".

Alturas fijas de contenedor: foto de producto 280px (220 en tablet, 190 en móvil), imagen de categoría 205px (150 / 165).

---

## 7. Componentes

Qué existe en el prototipo y cómo lo mapeamos sobre shadcn. Nombres en inglés porque son los del código.

| Componente | Base shadcn | Variantes / notas |
|---|---|---|
| `Button` | `button` | `primary` (ink, blanco, hover wine) · `outline` (transparente, borde ink, hover surface-3) · `link` (subrayado, 12px) · `text-link` (borde inferior 1px, 12px). Serif solo en una excepción, la caption del hero |
| `Eyebrow` | ninguna | 10px bold mayúscula tracking 0.2em. Siempre antes de un H2 |
| `SectionHeading` | ninguna | Eyebrow + H2 + acción opcional alineada abajo a la derecha. En móvil la acción baja |
| `FilterChip` | `toggle` | Pill, borde `line`, 12px. Activo: fondo ink, texto blanco. `aria-pressed` |
| `Tag` | `badge` | `wine` (sobre imagen de categoría, 8px) · `paper` (sobre foto de producto, 9px) |
| `ProductCard` | ninguna | Foto (botón) + kind + nombre serif 23px + sub + precio con nota + botón outline full-width |
| `CategoryCard` | ninguna | Imagen con tag opcional + título serif 19px con flecha + descripción 11px muted. Hover: zoom de imagen |
| `DestinationCard` | ninguna | Card que ocupa 2 columnas, fondo surface-2, para categorías que todavía apuntan al sitio viejo |
| `SearchField` | `input` | Sin borde, solo subrayado `line-strong`. En móvil se vuelve campo con fondo surface-1 y borde |
| `Select` | `select` | Borde `line`, fondo blanco, 12px padding. El de "ordenar" va sin borde |
| `Notice` | `alert` | Fondo surface-3, 11px muted, 12px padding. Sin ícono |
| `Dialog` | `dialog` | Fondo paper, sin radio, 850px máx, 88vh máx, scrim oscuro. Botón cerrar × de 30px arriba a la derecha |
| `CartRow` | ninguna | Imagen 75×90 + nombre bold + 2 líneas 12px + botón quitar subrayado. Borde inferior `line` |
| `Steps` | ninguna | Numeral serif 23px + texto, filas con borde inferior `line-strong` |
| `TopBar` | ninguna | Fondo olive, blanco, 10px tracking 0.14em |
| `BenefitsBar` | ninguna | Fondo surface-3, 11px centrado, separador "·" |
| `Header` | ninguna | Sticky, borde inferior `line`. Logo sobre bloque `ink-2`, buscador, bolsa con contador |
| `MainNav` | `navigation-menu` | Horizontal centrada, 12px, gap 32px. Activo: wine bold. En móvil scroll horizontal |
| `FloatingWhatsApp` | ninguna | Pill fija abajo a la derecha, fondo paper, borde `line-strong`, `shadow-float` |
| `Footer` | ninguna | Fondo ink, texto on-ink, logo 190px, links 12px, letra chica 10px on-ink-muted |

### Estados que el prototipo define

- Botón primario: hover → fondo wine. Botón outline: hover → fondo surface-3.
- Chip: activo → invertido.
- Imagen de card: hover → scale 1.05.
- Nav: activo → wine bold.
- Todo: focus-visible → anillo focus.

### Estados que el prototipo no define y hay que agregar

- Disabled en botones y chips.
- Loading en botón primario (agregar a la bolsa).
- Error en `Select` (hoy el error es un párrafo suelto debajo).
- Skeleton para cards mientras carga el catálogo.
- Hover en nav y en text-link (hoy no cambian).

---

## 8. Breakpoints

| Nombre | Valor | Qué cambia |
|---|---|---|
| `sm` | 650px | Todo pasa a 1 o 2 columnas, header a grilla, nav con scroll, botones a 44px |
| `lg` | 1000px | Hero más compacto, gaps reducidos, tipografía de títulos baja un escalón |
| `2xl` | 1500px | Solo centra el bloque de recargas a 1325px |

El prototipo es mobile-last: el CSS base es desktop y los media queries achican. En el proyecto lo damos vuelta a mobile-first, que es como funciona Tailwind. Los valores son los mismos.

---

## 9. Lo que cambié respecto al prototipo

Para que quede explícito:

1. Once beiges → cinco superficies con nombre.
2. Tres grises de borde → uno (`line-strong`).
3. Veinticuatro tamaños de fuente → doce niveles.
4. Espaciado arbitrario → grilla de 4px.
5. Piso de 10px en móvil para texto; el prototipo baja a 7px.
6. Georgia/Arial → Playfair Display + Montserrat.
7. Estados faltantes listados en la sección 7.

Todo lo demás es fiel al prototipo.

---

## 10. Dónde vive cada cosa en el código

| Qué | Dónde |
|---|---|
| Tokens (color, tipo, espaciado, radio, sombra) | `app/globals.css`, bloque `@theme` |
| Alias semánticos de shadcn mapeados a la marca | `app/globals.css`, bloque `:root` |
| Fuentes | `app/layout.tsx` |
| Primitives de shadcn re-vestidos | `components/ui/*` |
| Componentes propios de la tienda | `components/brand/*` |
| Merge de clases consciente de los tokens | `lib/utils.ts` |
| Referencia viva | `/design-system`, código en `app/design-system/` |
| Capturas para revisar | `node scripts/screenshot.mjs /ruta ./.screens http://localhost:3000` |
