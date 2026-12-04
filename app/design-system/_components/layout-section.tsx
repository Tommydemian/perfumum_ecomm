import * as React from "react";
import { SpecGroup, SpecSection, SpecTable, Stage, Token } from "./spec";

const steps = [
  { token: "1", px: 4 },
  { token: "2", px: 8 },
  { token: "3", px: 12 },
  { token: "4", px: 16 },
  { token: "5", px: 20 },
  { token: "6", px: 24 },
  { token: "8", px: 32 },
  { token: "10", px: 40 },
  { token: "section", px: 52 },
  { token: "16", px: 64 },
];

function LayoutSection() {
  return (
    <SpecSection
      id="espaciado"
      title="Espaciado y layout"
      intro={
        <>
          <p>
            Grilla de 4px, la que Tailwind trae por defecto. El prototipo usaba 7, 19, 21, 23 y
            31px; redondeados no se nota, pero ahora todo el proyecto comparte una sola escala.
          </p>
          <p>
            Esquinas rectas en todo. La única curva es la pastilla, para chips de filtro, el
            flotante de WhatsApp y el contador de la bolsa. Una sola sombra en todo el sitio.
          </p>
        </>
      }
    >
      <SpecGroup title="Escala">
        <Stage padded>
          <ul className="m-0 flex list-none flex-wrap items-end gap-4 p-0">
            {steps.map((step) => (
              <li key={step.token} className="flex flex-col items-center gap-2">
                <div
                  className="bg-wine"
                  style={{ width: step.px, height: step.px }}
                  aria-hidden="true"
                />
                <span className="font-mono text-micro text-ink-muted tabular-nums">
                  {step.px}
                </span>
              </li>
            ))}
          </ul>
        </Stage>
      </SpecGroup>

      <SpecGroup title="Ritmo de página">
        <SpecTable
          head={["Qué", "Desktop", "Móvil", "Token"]}
          rows={[
            ["Padding vertical de sección", "52px", "32px", <Token key="a">py-section / py-section-sm</Token>],
            ["Gutter horizontal", "4% del viewport", "16px", <Token key="b">px-gutter</Token>],
            ["Ancho máximo del contenido", "1440px", "", <Token key="c">max-w-page</Token>],
            ["Debajo del título de sección", "28px", "24px", <Token key="d">mb-7 / mb-6</Token>],
            ["Eyebrow a título", "12px", "12px", <Token key="e">mb-3</Token>],
            ["Título a párrafo", "16–24px", "16px", <Token key="f">mb-4 / mb-6</Token>],
            ["Párrafo a botones", "20px", "20px", <Token key="g">mt-5</Token>],
          ]}
        />
      </SpecGroup>

      <SpecGroup title="Grillas">
        <SpecTable
          head={["Grilla", "Desktop", "Móvil", "Gap"]}
          rows={[
            ["Categorías", "5 columnas", "2 columnas", "18px → 24px / 12px"],
            ["Productos", "4 columnas", "2 columnas", "24px → 24px / 12px"],
            ["Hero", "2 iguales", "1", "0"],
            ["Recargas", "1.5fr 1fr 1fr", "2", "32px → 16px"],
            ["Ficha de producto", "2 iguales", "1", "32px → 4px"],
          ]}
        />
      </SpecGroup>

      <SpecGroup title="Forma, borde, sombra, movimiento">
        <SpecTable
          head={["Propiedad", "Valor", "Dónde"]}
          rows={[
            ["Radio", "0", "Todo, salvo lo que es pastilla"],
            [<Token key="r">rounded-pill</Token>, "9999px", "Chips de filtro, WhatsApp, contador de bolsa"],
            ["Borde", "1px line", "Estructura. Ink para el botón outline, line-strong para subrayados"],
            [<Token key="s">shadow-float</Token>, "0 3px 14px negro 7%", "Solo el flotante de WhatsApp y popups"],
            ["Movimiento", "transform 300ms", "Zoom 1.03–1.05 en imágenes al hover. Nada más se anima"],
            ["Foco", "3px focus, offset 4px", "Todo lo interactivo. Respeta prefers-reduced-motion"],
          ]}
        />
      </SpecGroup>

      <SpecGroup title="Breakpoints">
        <SpecTable
          head={["Nombre", "Valor", "Qué cambia"]}
          rows={[
            [<Token key="sm">sm</Token>, "640px", "De 1–2 columnas a layout de escritorio. Header a fila, nav centrada, botones a 46px"],
            [<Token key="lg">lg</Token>, "1024px", "Hero en dos columnas, categorías a 5, productos a 4, alturas de imagen completas"],
            [<Token key="2xl">2xl</Token>, "1536px", "Solo centra bloques anchos"],
          ]}
        />
      </SpecGroup>
    </SpecSection>
  );
}

export { LayoutSection };
