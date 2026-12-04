import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Heading } from "@/components/brand/heading";
import { Logo } from "@/components/brand/logo";
import { ColorSection } from "./_components/color-section";
import { ComponentsSection } from "./_components/components-section";
import { CompositionsSection } from "./_components/compositions-section";
import { ImagerySection } from "./_components/imagery-section";
import { LayoutSection } from "./_components/layout-section";
import { PrinciplesSection } from "./_components/principles-section";
import { TypeSection } from "./_components/type-section";

export const metadata: Metadata = {
  title: "Sistema de diseño",
  description: "Tokens, tipografía, espaciado y componentes de la tienda PERFUMUMBUE.",
};

const chapters = [
  { id: "principios", label: "Principios" },
  { id: "color", label: "Color" },
  { id: "tipografia", label: "Tipografía" },
  { id: "espaciado", label: "Espaciado y layout" },
  { id: "imagen", label: "Imagen" },
  { id: "componentes", label: "Componentes" },
  { id: "composiciones", label: "Composiciones" },
];

export default function DesignSystemPage() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-ui focus:text-white"
      >
        Saltar al contenido
      </a>

      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-4 sm:px-gutter">
          <Logo framed width={132} />
          <p className="m-0 text-micro tracking-label text-ink-muted uppercase">
            Sistema de diseño
          </p>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-page flex-1 gap-12 px-4 py-8 sm:px-gutter sm:py-12 lg:gap-16">
        <nav
          aria-label="Capítulos"
          className="sticky top-8 hidden h-fit w-44 shrink-0 self-start lg:block"
        >
          <ol className="m-0 list-none border-l border-line p-0">
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <Link
                  href={`#${chapter.id}`}
                  className="-ml-px block border-l border-transparent py-1.5 pl-4 text-ui text-ink-muted hover:border-ink hover:text-ink"
                >
                  {chapter.label}
                </Link>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-8 pl-4 text-micro text-ink-muted">
            Fuente: prototipo navegable, revisión del 12/11/2026.
          </p>
        </nav>

        <main id="contenido" className="min-w-0 flex-1">
          <div className="mb-12 max-w-[62ch] sm:mb-16">
            <Eyebrow className="mb-4">PERFUMUMBUE · Referencia viva</Eyebrow>
            <Heading as="h1" level="display" className="mb-5 lg:text-h1">
              Un sistema para encontrar.
            </Heading>
            <p className="m-0 text-body-sm text-ink-soft sm:text-body-lg">
              Lo que se ve acá es lo que usa la tienda. Cada color, tamaño y componente sale de
              un token en <code className="font-mono text-[0.9em]">globals.css</code>; si algo
              cambia ahí, cambia en todas las pantallas. Esta página es el contrato.
            </p>
          </div>

          <nav aria-label="Capítulos" className="mb-10 lg:hidden">
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <Link
                    href={`#${chapter.id}`}
                    className="inline-flex min-h-9 items-center rounded-pill border border-line px-4 text-ui text-ink hover:border-ink"
                  >
                    {chapter.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <PrinciplesSection />
          <ColorSection />
          <TypeSection />
          <LayoutSection />
          <ImagerySection />
          <ComponentsSection />
          <CompositionsSection />
        </main>
      </div>
    </>
  );
}
