import * as React from "react";
import { Eyebrow } from "@/components/brand/eyebrow";
import { SpecGroup, SpecSection, SpecTable, Token } from "./spec";
import { cn } from "@/lib/utils";

type TypeRow = {
  token: string;
  className: string;
  sample: string;
  spec: string;
  use: string;
};

const display: TypeRow[] = [
  { token: "display", className: "text-display", sample: "Tu aroma.", spec: "46–79px fluido · 1.1 · −0.01em", use: "H1 del hero" },
  { token: "h1", className: "text-h1", sample: "Tu lugar en el mundo.", spec: "58px · 1.08 · −0.01em", use: "H1 fijo en desktop" },
  { token: "h2", className: "text-h2", sample: "¿Qué necesitás hoy?", spec: "38px · 1.15 · 0", use: "Títulos de sección" },
  { token: "h2-sm", className: "text-h2-sm", sample: "Tu bolsa de prueba", spec: "30px · 1.15 · 0", use: "Diálogos, H2 móvil" },
  { token: "h3", className: "text-h3", sample: "Bosque Aromático", spec: "23px · 1.2", use: "Nombre de producto, numerales" },
  { token: "h4", className: "text-h4", sample: "Recargas y bidones", spec: "19px · 1.25", use: "Card de categoría, caption" },
];

const body: TypeRow[] = [
  { token: "body-lg", className: "text-body-lg", sample: "Encontrá la fragancia que te acompaña y volvé a disfrutar tus espacios.", spec: "15px · 1.7", use: "Párrafo del hero" },
  { token: "body", className: "text-body", sample: "Entrá a recargas, elegí el producto que usás y después la fragancia.", spec: "15px · 1.5", use: "Base del documento" },
  { token: "body-sm", className: "text-body-sm", sample: "Compatible con LampBue. No usar como recarga de difusor de varas.", spec: "13px · 1.5", use: "Descripciones, ficha, inputs" },
  { token: "ui", className: "text-ui", sample: "Encontrar mis productos", spec: "12px · 1.3", use: "Botones, nav, links, tablas" },
  { token: "meta", className: "text-meta", sample: "7 productos en esta selección", spec: "11px · 1.4", use: "Subtítulos, herramientas, avisos" },
  { token: "micro", className: "text-micro", sample: "Precio de referencia", spec: "10px · 1.4", use: "Eyebrows, quick links, letra chica" },
  { token: "tag", className: "text-tag", sample: "VOLVÉ A TU AROMA", spec: "9px · 1 · 10px en móvil", use: "Etiqueta vino sobre imagen" },
];

function TypeSpecimen({ rows, serif }: { rows: TypeRow[]; serif?: boolean }) {
  return (
    <ul className="m-0 list-none divide-y divide-line border-y border-line p-0">
      {rows.map((row) => (
        <li
          key={row.token}
          className="grid grid-cols-1 gap-x-8 gap-y-2 py-5 lg:grid-cols-[11rem_1fr_14rem] lg:items-baseline"
        >
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:flex-col lg:items-start">
            <Token>{row.token}</Token>
            <span className="text-micro text-ink-muted tabular-nums">{row.spec}</span>
          </div>
          <p
            className={cn(
              "m-0 min-w-0 text-ink",
              serif ? "font-serif" : "font-sans",
              row.className,
              row.token === "tag" && "tracking-label-sm uppercase"
            )}
          >
            {row.sample}
          </p>
          <p className="m-0 text-meta text-ink-muted">{row.use}</p>
        </li>
      ))}
    </ul>
  );
}

function TypeSection() {
  return (
    <SpecSection
      id="tipografia"
      title="Tipografía"
      intro={
        <>
          <p>
            Dos familias con roles fijos. Playfair Display, una serif de alto contraste, para todo lo
            que es título o nombre, siempre en peso 400. Montserrat para cuerpo, botones y etiquetas.
          </p>
          <p>
            Los títulos van con tracking neutro: una Didone apretada pierde las finas. El aire
            editorial lo da el contraste de trazo. Las etiquetas en mayúscula llevan tracking abierto y nunca
            superan los 10px.
          </p>
        </>
      }
    >
      <SpecGroup title="Display y títulos" description="Serif, peso 400. Nunca bold.">
        <TypeSpecimen rows={display} serif />
      </SpecGroup>
      <SpecGroup title="Cuerpo y UI" description="Sans. El piso en móvil es 10px.">
        <TypeSpecimen rows={body} />
      </SpecGroup>
      <SpecGroup
        title="Etiquetas en mayúscula"
        description="Texto chico, mayúsculas, tracking abierto. Es el patrón que antecede a cada título y al nombre de producto."
      >
        <div className="grid gap-6 border-y border-line py-6 sm:grid-cols-3">
          <div>
            <Eyebrow>Directo a lo que buscás</Eyebrow>
            <p className="m-0 mt-2 text-micro text-ink-muted">
              <Token>eyebrow</Token> · 10px bold · <Token>tracking-label</Token> 0.2em
            </p>
          </div>
          <div>
            <p className="m-0 text-micro tracking-label-sm text-ink-muted uppercase">
              Recarga para LampBue
            </p>
            <p className="m-0 mt-2 text-micro text-ink-muted">
              kind · 10px · <Token>tracking-label-sm</Token> 0.13em
            </p>
          </div>
          <div>
            <p className="m-0 text-micro tracking-label-xs text-ink uppercase">
              Para LampBue
            </p>
            <p className="m-0 mt-2 text-micro text-ink-muted">
              badge · 10px · <Token>tracking-label-xs</Token> 0.08em
            </p>
          </div>
        </div>
      </SpecGroup>
      <SpecGroup title="Reglas">
        <SpecTable
          head={["Regla", "Por qué"]}
          rows={[
            ["Serif solo en títulos y nombres, nunca en botones (una excepción: la caption del hero).", "Si la serif aparece en UI deja de señalar jerarquía."],
            ["Peso 400 en toda la serif.", "Playfair en bold engorda las finas y pierde el contraste que le da carácter."],
            ["Nada por debajo de 10px en móvil.", "El prototipo bajaba a 7px. Cambio deliberado por legibilidad."],
            ["Una etiqueta en mayúscula nunca supera los 10px.", "Si necesita ser más grande, no es etiqueta, es título."],
            ["Líneas de texto corrido de menos de 70 caracteres.", "Los párrafos usan max-w-prose."],
          ]}
        />
      </SpecGroup>
    </SpecSection>
  );
}

export { TypeSection };
