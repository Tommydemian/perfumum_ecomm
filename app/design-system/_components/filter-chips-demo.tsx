"use client";

import * as React from "react";
import { Toggle } from "@/components/ui/toggle";
import { categories, type CategorySlug } from "@/lib/catalog";

const options: { slug: CategorySlug; label: string }[] = [
  { slug: "all", label: "Todos los productos" },
  ...categories.map((category) => ({ slug: category.slug, label: category.label })),
];

/** Single-select chip group, as used above the catalog grid. */
function FilterChipsDemo() {
  const [active, setActive] = React.useState<CategorySlug>("all");
  const count = active === "all" ? 7 : active === "refills" ? 3 : active === "perfumes" ? 3 : 1;

  return (
    <div>
      <div role="group" aria-label="Filtrar productos" className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Toggle
            key={option.slug}
            pressed={active === option.slug}
            onPressedChange={() => setActive(option.slug)}
            className="max-sm:text-micro"
          >
            {option.label}
          </Toggle>
        ))}
      </div>
      <p role="status" aria-live="polite" className="m-0 mt-4 text-meta text-ink-muted tabular-nums">
        {count} productos en esta selección
      </p>
    </div>
  );
}

export { FilterChipsDemo };
