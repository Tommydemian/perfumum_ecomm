import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Heading } from "@/components/brand/heading";
import type { Category } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type CategoryCardProps = {
  category: Category;
  href: string;
  className?: string;
};

/**
 * Category tile. Image block with optional wine tag, serif title with arrow,
 * one-line description. Hover zooms the image only.
 */
function CategoryCard({ category, href, className }: CategoryCardProps) {
  const isLifestyle = category.treatment === "lifestyle";
  return (
    <Link
      href={href}
      data-slot="category-card"
      className={cn("group/category block min-w-0 text-left", className)}
    >
      <div className="relative h-[10.3125rem] overflow-hidden bg-surface-2 lg:h-category-image">
        {category.image ? (
          <Image
            src={category.image}
            alt={category.imageAlt ?? category.label}
            fill
            sizes="(max-width: 640px) 50vw, 20vw"
            className={cn(
              "transition-transform duration-300 ease-image group-hover/category:scale-105 motion-reduce:transition-none",
              isLifestyle ? "object-cover" : "packshot"
            )}
          />
        ) : null}
        {category.tag ? (
          <Badge variant="wine" className="absolute top-2.5 left-2.5">
            {category.tag}
          </Badge>
        ) : null}
      </div>
      <Heading
        as="h3"
        level="h4"
        className="mt-4 mb-2 flex items-start justify-between gap-2 group-hover/category:text-wine"
      >
        <span>{category.label}</span>
        <span aria-hidden="true" className="shrink-0">
          ↗
        </span>
      </Heading>
      <p className="m-0 text-meta text-ink-muted max-sm:text-micro">
        {category.description}
      </p>
    </Link>
  );
}

export { CategoryCard };
