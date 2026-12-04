import * as React from "react";
import { cn } from "@/lib/utils";

type StepsProps = {
  /** Ordered. Numbering is implied by position. */
  items: string[];
  className?: string;
};

/** Numbered sequence: serif numeral, sans label, hairline between rows. */
function Steps({ items, className }: StepsProps) {
  return (
    <ol data-slot="steps" className={cn("m-0 list-none p-0", className)}>
      {items.map((item, index) => (
        <li
          key={item}
          className="flex items-baseline gap-3 border-b border-line-strong py-4 text-body-sm text-ink"
        >
          <span className="font-serif text-h3 tabular-nums" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export { Steps };
