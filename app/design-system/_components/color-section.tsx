import * as React from "react";
import { SpecGroup, SpecSection, Token } from "./spec";
import { cn } from "@/lib/utils";

type SwatchDef = {
  token: string;
  hex: string;
  use: string;
  /** Tailwind class painting this color as a background. */
  className: string;
  onDark?: boolean;
};

const core: SwatchDef[] = [
  { token: "ink", hex: "#24251f", use: "Texto, botón primario, footer", className: "bg-ink", onDark: true },
  { token: "wine", hex: "#663d39", use: "Acento único", className: "bg-wine", onDark: true },
  { token: "paper", hex: "#faf8f3", use: "Fondo de página y diálogos", className: "bg-paper" },
  { token: "line", hex: "#dcd8ce", use: "Bordes de 1px, divisores", className: "bg-line" },
  { token: "ink-muted", hex: "#6d6d62", use: "Texto secundario, metadatos", className: "bg-ink-muted", onDark: true },
  { token: "ink-soft", hex: "#55584d", use: "Párrafos largos sobre tintes", className: "bg-ink-soft", onDark: true },
];

const surfaces: SwatchDef[] = [
  { token: "surface-1", hex: "#efeee5", use: "Hero, estado vacío, buscador móvil", className: "bg-surface-1" },
  { token: "surface-2", hex: "#eeede7", use: "Fondo de fotos de producto", className: "bg-surface-2" },
  { token: "surface-3", hex: "#e8e8df", use: "Avisos, contador, hover outline", className: "bg-surface-3" },
  { token: "surface-4", hex: "#e6e8de", use: "Bloque de recargas", className: "bg-surface-4" },
  { token: "surface-deep", hex: "#ddd8ca", use: "Placeholder de la foto del hero", className: "bg-surface-deep" },
];

const dark: SwatchDef[] = [
  { token: "ink-2", hex: "#20201e", use: "Bloque detrás del logo", className: "bg-ink-2", onDark: true },
  { token: "olive", hex: "#34382e", use: "Barra superior", className: "bg-olive", onDark: true },
  { token: "on-ink", hex: "#eeeee5", use: "Texto sobre fondos oscuros", className: "bg-on-ink" },
  { token: "on-ink-muted", hex: "#b9bcb0", use: "Letra chica sobre oscuro", className: "bg-on-ink-muted" },
];

const states: SwatchDef[] = [
  { token: "line-strong", hex: "#95988b", use: "Subrayado del buscador, pasos", className: "bg-line-strong", onDark: true },
  { token: "focus", hex: "#966f47", use: "Anillo de foco, 3px + 4px offset", className: "bg-focus", onDark: true },
  { token: "error", hex: "#8a2929", use: "Validación", className: "bg-error", onDark: true },
];

function Swatch({ token, hex, use, className, onDark }: SwatchDef) {
  return (
    <li className="min-w-0 border border-line">
      <div
        className={cn(
          "flex h-20 items-end px-3 pb-2 font-mono text-micro",
          className,
          onDark ? "text-white/80" : "text-ink/70"
        )}
      >
        {hex}
      </div>
      <div className="px-3 py-2.5">
        <p className="m-0 text-ui text-ink">
          <Token>{token}</Token>
        </p>
        <p className="m-0 mt-1.5 text-meta text-ink-muted">{use}</p>
      </div>
    </li>
  );
}

function SwatchGrid({ items }: { items: SwatchDef[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <Swatch key={item.token} {...item} />
      ))}
    </ul>
  );
}

function ColorSection() {
  return (
    <SpecSection
      id="color"
      title="Color"
      intro={
        <>
          <p>
            Tinta sobre papel. El vino aparece en tres lugares y nada más: el ítem activo del
            menú, el hover del botón primario y las etiquetas sobre imágenes.
          </p>
          <p>
            Las once variantes de beige del prototipo quedaron en cinco superficies con nombre.
            Si una pantalla nueva pide un segundo acento o un sexto beige, está saliendo del
            sistema.
          </p>
        </>
      }
    >
      <SpecGroup title="Paleta base">
        <SwatchGrid items={core} />
      </SpecGroup>
      <SpecGroup
        title="Superficies"
        description="Escalones de un mismo beige. Se usan para separar bloques sin bordes ni sombras."
      >
        <SwatchGrid items={surfaces} />
      </SpecGroup>
      <SpecGroup title="Oscuros">
        <SwatchGrid items={dark} />
      </SpecGroup>
      <SpecGroup
        title="Bordes y estados"
        description="El foco es un cobre cálido, distinto del vino a propósito, para que nunca se confunda con un estado activo."
      >
        <SwatchGrid items={states} />
      </SpecGroup>
      <SpecGroup
        title="Contraste"
        description="Medido con la fórmula WCAG. Muted no baja de 11px porque sobre surface-2 queda justo en el límite AA."
      >
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          <ContrastTile bg="bg-paper" fg="text-ink" label="ink / paper" ratio="14.6" />
          <ContrastTile bg="bg-paper" fg="text-ink-muted" label="ink-muted / paper" ratio="4.9" />
          <ContrastTile bg="bg-surface-2" fg="text-ink-muted" label="ink-muted / surface-2" ratio="4.5" />
          <ContrastTile bg="bg-wine" fg="text-white" label="white / wine" ratio="9.2" />
        </ul>
      </SpecGroup>
    </SpecSection>
  );
}

function ContrastTile({ bg, fg, label, ratio }: { bg: string; fg: string; label: string; ratio: string }) {
  return (
    <li className={cn("border border-line p-4", bg)}>
      <p className={cn("m-0 font-serif text-h3", fg)}>Aa</p>
      <p className={cn("m-0 mt-2 text-meta", fg)}>{label}</p>
      <p className={cn("m-0 text-meta tabular-nums", fg)}>{ratio}:1</p>
    </li>
  );
}

export { ColorSection };
