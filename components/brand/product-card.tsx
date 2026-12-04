import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/brand/heading";
import { Price } from "@/components/brand/price";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  href: string;
  priority?: boolean;
  className?: string;
};

/**
 * Catalog card. Packshot on surface-2, kind label, serif name, one action.
 * The whole photo is a link; the button repeats it for clarity.
 */
function ProductCard({ product, href, priority = false, className }: ProductCardProps) {
  const actionLabel = product.hasVariants ? "Elegir fragancia" : "Ver producto";
  return (
    <article data-slot="product-card" className={cn("flex min-w-0 flex-col", className)}>
      <Link
        href={href}
        aria-label={`Ver ${product.name}`}
        className="group/photo relative block h-[11.875rem] w-full overflow-hidden bg-surface-2 sm:h-[13.75rem] lg:h-product-photo"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          className="packshot transition-transform duration-300 ease-image group-hover/photo:scale-[1.03] motion-reduce:transition-none"
        />
        <Badge variant="paper" className="absolute top-3 left-3">
          {product.badge}
        </Badge>
      </Link>

      <p className="mt-4 mb-2 text-micro tracking-label-sm text-ink-muted uppercase">
        {product.kind}
      </p>
      <Heading as="h3" level="h3" className="mb-2 max-sm:text-[1.25rem]">
        {product.name}
      </Heading>
      <p className="m-0 mb-3 min-h-[2.25em] text-meta text-ink-muted max-sm:text-micro">
        {product.description}
      </p>
      <Price amount={product.price} note="Precio de referencia" className="max-sm:text-ui" />

      <Button
        variant="outline"
        className="mt-4 w-full px-3 py-3 max-sm:min-h-control-sm max-sm:text-micro"
        render={<Link href={href} />}
      >
        {actionLabel}
        <span aria-hidden="true">→</span>
      </Button>
    </article>
  );
}

export { ProductCard };
