import * as React from "react";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

type PriceProps = React.ComponentProps<"div"> & {
  amount: number;
  /** Small muted note next to the figure, e.g. "Precio de referencia". */
  note?: string;
};

/** Price row: tabular figures, note pushed to the far edge. */
function Price({ amount, note, className, ...props }: PriceProps) {
  return (
    <div
      data-slot="price"
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm text-ink tabular-nums",
        className
      )}
      {...props}
    >
      <span>{formatPrice(amount)}</span>
      {note ? <small className="text-micro text-ink-muted">{note}</small> : null}
    </div>
  );
}

export { Price };
