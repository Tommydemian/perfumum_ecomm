"use client";

import * as React from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const fragrances = ["Gardenia", "Orange Santal", "Hojas de Higo"];
const sortOptions = [
  { value: "featured", label: "Selección de la marca" },
  { value: "low", label: "Menor precio" },
  { value: "high", label: "Mayor precio" },
];

/** Boxed select for forms. */
function VariantSelectDemo() {
  return (
    <div className="max-w-sm">
      <Label htmlFor="variant-demo" className="mb-2.5">
        Fragancia
      </Label>
      <Select items={fragrances.map((f) => ({ value: f, label: f }))}>
        <SelectTrigger id="variant-demo">
          <SelectValue placeholder="Elegí una opción" />
        </SelectTrigger>
        <SelectContent>
          {fragrances.map((fragrance) => (
            <SelectItem key={fragrance} value={fragrance}>
              {fragrance}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** Borderless select for the catalog toolbar. */
function SortSelectDemo() {
  return (
    <div className="flex items-center justify-between gap-4 text-meta text-ink-muted">
      <p role="status" className="m-0 tabular-nums">
        7 productos en esta selección
      </p>
      <div className="flex items-center gap-2">
        <Label htmlFor="sort-demo" className="text-meta font-normal text-ink-muted">
          Ordenar
        </Label>
        <Select defaultValue="featured" items={sortOptions}>
          <SelectTrigger id="sort-demo" size="sm" className="w-auto">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" alignItemWithTrigger={false}>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export { VariantSelectDemo, SortSelectDemo };
