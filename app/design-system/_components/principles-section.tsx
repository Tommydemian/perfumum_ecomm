import * as React from "react";
import { SpecSection } from "./spec";

const principles = [
  {
    title: "Papel, no blanco",
    body: "Todo vive sobre #faf8f3. El blanco puro aparece solo dentro de un campo de formulario.",
  },
  {
    title: "Esquinas rectas",
    body: "Ningún botón, card ni diálogo tiene radio. Las únicas curvas son pastillas: chips, WhatsApp y el contador.",
  },
  {
    title: "Casi sin sombras",
    body: "Una sola sombra en el sitio. La profundidad se hace con superficies tintadas y bordes de 1px.",
  },
  {
    title: "Un solo acento",
    body: "El vino aparece en el ítem activo del menú, el hover del primario y las etiquetas sobre imagen. Nada más.",
  },
  {
    title: "Serif para nombrar, sans para operar",
    body: "Títulos y nombres de producto en Playfair Display 400. Botones, navegación y datos en Montserrat.",
  },
  {
    title: "El movimiento responde",
    body: "Nada se anima solo. Las imágenes se acercan al hover, los diálogos aparecen al abrirlos, y eso es todo.",
  },
];

function PrinciplesSection() {
  return (
    <SpecSection
      id="principios"
      title="Principios"
      intro={
        <p>
          Una tienda de perfumería con tono editorial, no de marketplace. Seis decisiones del
          prototipo que lo definen. Si una pantalla nueva necesita romper una, es una
          conversación, no un ajuste.
        </p>
      }
    >
      <ol className="m-0 grid list-none gap-px border border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle) => (
          <li key={principle.title} className="bg-paper p-5 sm:p-6">
            <h3 className="m-0 font-serif text-h4 text-ink">{principle.title}</h3>
            <p className="m-0 mt-2 text-body-sm text-ink-soft">{principle.body}</p>
          </li>
        ))}
      </ol>
    </SpecSection>
  );
}

export { PrinciplesSection };
