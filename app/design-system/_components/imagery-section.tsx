import * as React from "react";
import Image from "next/image";
import { SpecGroup, SpecSection, Stage, Token } from "./spec";

function ImagerySection() {
  return (
    <SpecSection
      id="imagen"
      title="Imagen"
      intro={
        <p>
          Dos tratamientos, y conviene no mezclarlos. El packshot es el producto recortado sobre
          surface-2, con mezcla multiply para que el blanco de la foto desaparezca contra el
          beige. El lifestyle es foto ambientada a sangre, sin mezcla.
        </p>
      }
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <SpecGroup title="Packshot" description={<>Clase <Token>packshot</Token>: object-contain + mix-blend-multiply sobre surface-2.</>}>
          <Stage padded={false}>
            <div className="relative h-72 bg-surface-2">
              <Image
                src="/images/perfume-gardenia.jpg"
                alt="Perfume Gardenia, frasco sobre fondo papel"
                fill
                sizes="(max-width: 640px) 100vw, 40vw"
                className="packshot"
              />
            </div>
          </Stage>
        </SpecGroup>
        <SpecGroup title="Lifestyle" description="object-cover, sin mezcla. Hero y categorías ambientadas.">
          <Stage padded={false}>
            <div className="relative h-72 bg-surface-deep">
              <Image
                src="/images/difusores-de-varas.webp"
                alt="Difusores de varas en una mesa de madera"
                fill
                sizes="(max-width: 640px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Stage>
        </SpecGroup>
      </div>
      <SpecGroup
        title="Alturas fijas"
        description="Los contenedores de imagen tienen altura fija para que la grilla no salte mientras cargan."
      >
        <ul className="m-0 grid list-none gap-3 p-0 text-ui text-ink-soft sm:grid-cols-3">
          <li className="border border-line p-4">
            <p className="m-0 text-ink">Foto de producto</p>
            <p className="m-0 mt-1 tabular-nums">280px · 220px tablet · 190px móvil</p>
          </li>
          <li className="border border-line p-4">
            <p className="m-0 text-ink">Imagen de categoría</p>
            <p className="m-0 mt-1 tabular-nums">205px · 165px móvil</p>
          </li>
          <li className="border border-line p-4">
            <p className="m-0 text-ink">Hero</p>
            <p className="m-0 mt-1 tabular-nums">405px mínimo · 240–270px móvil</p>
          </li>
        </ul>
      </SpecGroup>
    </SpecSection>
  );
}

export { ImagerySection };
