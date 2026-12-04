import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/brand/eyebrow";
import { FloatingWhatsApp } from "@/components/brand/floating-whatsapp";
import { Heading } from "@/components/brand/heading";
import { Hero } from "@/components/brand/hero";
import { SiteFooter } from "@/components/brand/site-footer";
import { SiteHeader } from "@/components/brand/site-header";
import { Steps } from "@/components/brand/steps";
import { BenefitsBar, TopBar } from "@/components/brand/top-bar";
import { categories, WHATSAPP_URL } from "@/lib/catalog";
import { SpecGroup, SpecSection, Stage } from "./spec";

const navItems = [
  { label: "Todos los productos", href: "/catalogo" },
  ...categories.map((category) => ({
    label: category.label,
    href: `/categoria/${category.slug}`,
  })),
  { label: "Locales", href: "https://www.perfumumbue.com/locales", external: true },
];

function CompositionsSection() {
  return (
    <SpecSection
      id="composiciones"
      title="Composiciones"
      intro={
        <p>
          Los bloques de página armados con los componentes de arriba. Son la referencia de cómo
          se combinan: qué superficie va con qué, cuánto aire hay entre un eyebrow y su título,
          dónde se corta en móvil.
        </p>
      }
    >
      <SpecGroup title="Cabecera" description="Barra superior, beneficios, header sticky con buscador y bolsa, nav de categorías.">
        <Stage padded={false}>
          <TopBar action={<Button variant="link" className="text-white hover:text-white/80">Ver diagnóstico ↗</Button>}>
            Propuesta UX · prototipo navegable
          </TopBar>
          <BenefitsBar items={["Envíos a todo el país", "Atención personalizada, de persona a persona"]} />
          <SiteHeader navItems={navItems} activeHref="/categoria/refills" bagCount={2} sticky={false} />
        </Stage>
      </SpecGroup>

      <SpecGroup title="Hero" description="Columna de copy sobre surface-1, foto a sangre con caption translúcida. En móvil la foto va segunda y se recorta a 270px.">
        <Stage padded={false}>
          <Hero
            eyebrow="El arte de perfumar, por Marta Harff"
            title={
              <>
                Tu aroma.
                <br />
                Tu lugar en
                <br />
                el mundo.
              </>
            }
            copy={
              <>
                Encontrá la fragancia que te acompaña
                <br className="max-sm:hidden" /> y volvé a disfrutar tus espacios.
              </>
            }
            actions={[
              { label: "Encontrar mis productos", href: "/catalogo" },
              { label: "Quiero una recarga", href: "/categoria/refills", variant: "outline" },
            ]}
            quickLinks={[
              { label: "Gardenia", href: "/buscar?q=Gardenia" },
              { label: "Bosque Aromático", href: "/buscar?q=Bosque" },
            ]}
            image={{
              src: "/images/hero-lampbue.png",
              alt: "LampBue de vidrio, protagonista de tu ritual de perfumación",
            }}
            caption={{ label: "Un ritual para tu hogar", action: "Descubrí LampBue", href: "/categoria/lampbue" }}
          />
        </Stage>
      </SpecGroup>

      <SpecGroup title="Bloque de recargas" description="Surface-4, tres columnas 1.5fr 1fr 1fr. Es el único bloque con numeración porque es una secuencia real.">
        <Stage padded={false}>
          <div className="grid items-center gap-6 bg-surface-4 px-6 py-7 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-8 lg:px-[5%] lg:py-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <Eyebrow className="mb-3">Para quienes ya nos eligen</Eyebrow>
              <Heading as="h3" level="h2" className="mb-4 lg:text-[2.25rem]">
                Tu fragancia de siempre.
                <br />
                Un camino más simple.
              </Heading>
              <p className="m-0 mb-5 max-w-prose text-body-sm text-ink-soft">
                Entrá a recargas, elegí el producto que usás y después la fragancia. Así de cerca.
              </p>
              <Button render={<Link href="/categoria/refills" />}>
                Encontrar mi recarga <span aria-hidden="true">→</span>
              </Button>
            </div>
            <div className="relative h-52 lg:h-72">
              <Image
                src="/images/recarga-lampbue-hojas-de-higo.jpg"
                alt="Recarga LampBue Hojas de Higo"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="packshot"
              />
            </div>
            <Steps
              items={[
                "Elegí el tipo de recarga",
                "Encontrá tu fragancia",
                "Revisá formato y disponibilidad",
              ]}
            />
          </div>
        </Stage>
      </SpecGroup>

      <SpecGroup title="Asesoría" description="Bloque centrado. El único lugar donde el eyebrow puede ocupar dos líneas.">
        <Stage>
          <div className="mx-auto max-w-xl py-4 text-center">
            <Eyebrow className="mb-4 leading-relaxed">
              El aroma correcto empieza con una conversación
            </Eyebrow>
            <Heading as="h3" level="h2">
              Te ayudamos a elegir.
            </Heading>
            <p className="mx-auto my-5 max-w-prose text-sm text-ink-muted">
              Si no recordás el nombre o querés conocer algo nuevo, una asesora te acompaña de
              forma personalizada.
            </p>
            <Button variant="outline" render={<a href={WHATSAPP_URL} target="_blank" rel="noopener" />}>
              Hablar con una asesora por WhatsApp <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Stage>
      </SpecGroup>

      <SpecGroup title="Pie y flotante" description="Footer en tinta. El flotante de WhatsApp es el único elemento con sombra; acá se muestra en posición estática.">
        <Stage padded={false}>
          <SiteFooter
            tagline="Fragancias con identidad. Atención cercana."
            links={[
              { label: "Marta Harff", href: "https://www.perfumumbue.com/marta-harff", external: true },
              { label: "Nuestros locales", href: "https://www.perfumumbue.com/locales", external: true },
              { label: "Sobre esta propuesta", href: "/propuesta" },
            ]}
            smallPrint="Prototipo de experiencia · No procesa compras ni pagos. Fotos del sitio actual. Precios de referencia, sin sincronización de stock."
          />
        </Stage>
        <Stage label="FloatingWhatsApp" className="mt-3">
          <FloatingWhatsApp className="static inline-flex" />
        </Stage>
      </SpecGroup>
    </SpecSection>
  );
}

export { CompositionsSection };
