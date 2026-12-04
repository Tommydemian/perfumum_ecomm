import * as React from "react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { CategoryCard } from "@/components/brand/category-card";
import { DestinationCard } from "@/components/brand/destination-card";
import { Price } from "@/components/brand/price";
import { ProductCard } from "@/components/brand/product-card";
import { SearchField } from "@/components/brand/search-field";
import { SectionHeading } from "@/components/brand/section-heading";
import { Steps } from "@/components/brand/steps";
import { categories, products } from "@/lib/catalog";
import { FilterChipsDemo } from "./filter-chips-demo";
import { ProductDialogDemo } from "./dialog-demo";
import { SortSelectDemo, VariantSelectDemo } from "./select-demo";
import { SpecGroup, SpecSection, SpecTable, Stage, Token } from "./spec";

function ComponentsSection() {
  return (
    <SpecSection
      id="componentes"
      title="Componentes"
      intro={
        <>
          <p>
            Cada componente vive en <Token>components/ui</Token> si es un primitive de shadcn
            re-vestido, o en <Token>components/brand</Token> si es propio de la tienda. Todos
            consumen los tokens; ninguno trae un color o un tamaño suelto.
          </p>
          <p>Los estados que el prototipo no definía están agregados: disabled, loading, error, skeleton y hover en navegación.</p>
        </>
      }
    >
      <SpecGroup
        title="Button"
        description="Esquinas rectas, 12px, alto mínimo 46px. El primario pasa a vino en hover: es el único lugar donde el vino es superficie."
      >
        <Stage>
          <div className="flex flex-wrap items-center gap-3">
            <Button>
              Encontrar mis productos <span aria-hidden="true">→</span>
            </Button>
            <Button variant="outline">Quiero una recarga</Button>
            <Button variant="ghost">Seguir explorando</Button>
            <Button variant="link">Gardenia ↗</Button>
            <Button variant="text-link">
              Ver todos los productos <span aria-hidden="true">→</span>
            </Button>
          </div>
        </Stage>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <Stage label="size=sm · móvil, 44px">
            <div className="flex flex-wrap gap-2">
              <Button size="sm">Encontrar mi recarga</Button>
              <Button size="sm" variant="outline">
                Ver producto
              </Button>
            </div>
          </Stage>
          <Stage label="disabled · aria-busy">
            <div className="flex flex-wrap gap-2">
              <Button disabled>Sin stock</Button>
              <Button aria-busy>Agregando…</Button>
            </div>
          </Stage>
          <Stage label='typeface="serif" · solo la caption del hero'>
            <Button variant="ghost" typeface="serif" size="none" className="px-0">
              Descubrí LampBue <span aria-hidden="true">→</span>
            </Button>
          </Stage>
        </div>
      </SpecGroup>

      <SpecGroup
        title="Eyebrow y SectionHeading"
        description="El eyebrow antecede a cada H2. SectionHeading alinea una acción al borde opuesto, abajo. En móvil la acción baja."
      >
        <Stage>
          <SectionHeading
            eyebrow="Directo a lo que buscás"
            title="¿Qué necesitás hoy?"
            as="h3"
            action={
              <Button variant="text-link" render={<Link href="/catalogo" />}>
                Ver todos los productos <span aria-hidden="true">→</span>
              </Button>
            }
            className="mb-0"
          />
        </Stage>
        <Stage label="con nota en lugar de acción" className="mt-3">
          <SectionHeading
            eyebrow="Tu próximo ritual"
            title="Una selección para vos"
            as="h3"
            note="Selección ilustrativa · precios de referencia"
            className="mb-0"
          />
        </Stage>
      </SpecGroup>

      <SpecGroup title="Badge" description="Etiquetas sobre imagen. Vino para el acento, papel para lo silencioso.">
        <Stage>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="wine">Volvé a tu aroma</Badge>
            <Badge variant="paper" className="outline outline-line">
              Para LampBue
            </Badge>
            <Badge variant="ink">Nuevo</Badge>
            <Badge variant="outline">Sin stock</Badge>
          </div>
        </Stage>
      </SpecGroup>

      <SpecGroup
        title="FilterChip"
        description="El único control en forma de pastilla. Selección única; el activo se invierte a tinta."
      >
        <Stage>
          <FilterChipsDemo />
        </Stage>
      </SpecGroup>

      <SpecGroup title="SearchField, Input y Select">
        <div className="grid gap-3 lg:grid-cols-2">
          <Stage label="SearchField · header">
            <SearchField />
          </Stage>
          <Stage label="Input">
            <div className="grid max-w-sm gap-2.5">
              <Label htmlFor="email-demo">Email</Label>
              <Input
                id="email-demo"
                type="email"
                name="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="nombre@correo.com"
              />
            </div>
          </Stage>
          <Stage label="Select · formulario">
            <VariantSelectDemo />
          </Stage>
          <Stage label="Select size=sm · barra de herramientas del catálogo">
            <SortSelectDemo />
          </Stage>
        </div>
      </SpecGroup>

      <SpecGroup title="Notice y error" description="Sin ícono, sin borde. El error es texto suelto bajo el campo, en vino oscuro.">
        <Stage>
          <div className="grid max-w-md gap-3">
            <Alert>
              <AlertDescription>
                Este prototipo no realiza pedidos ni cobra. En la versión final, acá continuaría
                el checkout.
              </AlertDescription>
            </Alert>
            <Alert variant="error">
              <AlertDescription>Elegí la fragancia antes de agregarla.</AlertDescription>
            </Alert>
          </div>
        </Stage>
      </SpecGroup>

      <SpecGroup
        title="Dialog"
        description="Fondo papel, sin radio, 850px máximo, 88vh máximo, backdrop oscuro. Abrí la ficha e intentá agregar sin elegir fragancia para ver el error."
      >
        <Stage>
          <ProductDialogDemo />
        </Stage>
      </SpecGroup>

      <SpecGroup title="ProductCard" description="Packshot en surface-2, kind, nombre serif, precio con nota y acción outline a todo el ancho.">
        <Stage>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} href={`/producto/${product.id}`} />
            ))}
          </div>
        </Stage>
        <Stage label="skeleton · mientras carga el catálogo" className="mt-3">
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-6">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} aria-hidden="true">
                <Skeleton className="h-[11.875rem] w-full lg:h-product-photo" />
                <Skeleton className="mt-4 h-2.5 w-24" />
                <Skeleton className="mt-3 h-5 w-3/4" />
                <Skeleton className="mt-3 h-2.5 w-1/2" />
                <Skeleton className="mt-4 h-11 w-full" />
              </div>
            ))}
          </div>
        </Stage>
      </SpecGroup>

      <SpecGroup title="CategoryCard" description="Imagen con tag opcional, título serif con flecha, descripción de una línea. El hover acerca la imagen y pinta el título de vino.">
        <Stage>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-5 lg:gap-[1.125rem]">
            {categories.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                href={`/categoria/${category.slug}`}
              />
            ))}
          </div>
        </Stage>
      </SpecGroup>

      <SpecGroup title="DestinationCard" description="Para categorías que todavía apuntan a la tienda actual. Ocupa dos columnas de la grilla de productos.">
        <Stage>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
            <DestinationCard
              eyebrow="Continuá en la tienda actual"
              title="Difusores y textiles"
              links={[
                { label: "Ver difusores", href: "https://www.perfumumbue.com/productos/integral/varas" },
                { label: "Ver textiles", href: "https://www.perfumumbue.com/productos/integral/textil" },
              ]}
            >
              <p>
                En el sitio final este espacio tendrá el catálogo completo con filtros y precios.
              </p>
            </DestinationCard>
          </div>
        </Stage>
      </SpecGroup>

      <SpecGroup title="Price y Steps">
        <div className="grid gap-3 lg:grid-cols-2">
          <Stage label="Price · tabular-nums, formato es-AR">
            <div className="max-w-xs">
              <Price amount={135000} note="Precio de referencia" />
            </div>
          </Stage>
          <Stage label="Steps · numeral serif, el orden importa">
            <Steps
              items={[
                "Elegí el tipo de recarga",
                "Encontrá tu fragancia",
                "Revisá formato y disponibilidad",
              ]}
            />
          </Stage>
        </div>
      </SpecGroup>

      <SpecGroup title="Estados">
        <SpecTable
          head={["Elemento", "Hover", "Activo / pressed", "Focus", "Disabled"]}
          rows={[
            ["Button primary", "fondo wine", "", "anillo focus 3px", "opacidad 40%"],
            ["Button outline / ghost", "fondo surface-3", "", "anillo focus 3px", "opacidad 40%"],
            ["Link, text-link", "texto wine", "", "anillo focus 3px", ""],
            ["FilterChip", "borde line-strong", "fondo ink, texto blanco", "anillo focus 3px", "opacidad 40%"],
            ["Nav item", "texto wine", "wine bold + aria-current", "anillo focus 3px", ""],
            ["Input / Select", "borde line-strong", "", "anillo focus 3px", "fondo surface-1"],
            ["Imagen de card", "scale 1.03–1.05", "", "", ""],
          ]}
        />
      </SpecGroup>

      <SpecGroup title="Inventario">
        <SpecTable
          head={["Componente", "Base", "Archivo"]}
          rows={[
            ["Button", "shadcn button", <Token key="1">components/ui/button.tsx</Token>],
            ["Badge", "shadcn badge", <Token key="2">components/ui/badge.tsx</Token>],
            ["Toggle (FilterChip)", "shadcn toggle", <Token key="3">components/ui/toggle.tsx</Token>],
            ["Input, Label, Select, Dialog, Alert, Skeleton, Table", "shadcn", <Token key="4">components/ui/*</Token>],
            ["Eyebrow, Heading, Section, SectionHeading, Price", "propios", <Token key="5">components/brand/*</Token>],
            ["ProductCard, CategoryCard, DestinationCard, CartRow, Steps", "propios", <Token key="6">components/brand/*</Token>],
            ["TopBar, BenefitsBar, SearchField, MainNav, SiteHeader, Hero, FloatingWhatsApp, SiteFooter", "propios", <Token key="7">components/brand/*</Token>],
          ]}
        />
      </SpecGroup>
    </SpecSection>
  );
}

export { ComponentsSection };
