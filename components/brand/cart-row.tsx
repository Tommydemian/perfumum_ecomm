import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

type CartRowProps = {
  name: string;
  detail: string;
  price: number;
  image: string;
  onRemove?: () => void;
  className?: string;
};

/** One line in the bag: thumbnail, name, detail, price, remove. */
function CartRow({ name, detail, price, image, onRemove, className }: CartRowProps) {
  return (
    <div
      data-slot="cart-row"
      className={cn("flex items-center gap-5 border-b border-line py-5", className)}
    >
      <div className="relative h-[5.625rem] w-[4.6875rem] shrink-0 bg-surface-2">
        <Image src={image} alt="" fill sizes="75px" className="packshot" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="m-0 text-body-sm font-semibold text-ink">{name}</p>
        <p className="m-0 mt-1 truncate text-ui text-ink-muted">{detail}</p>
        <p className="m-0 mt-1 text-ui text-ink tabular-nums">{formatPrice(price)}</p>
      </div>
      {onRemove ? (
        <Button variant="link" onClick={onRemove} aria-label={`Quitar ${name}`}>
          Quitar
        </Button>
      ) : null}
    </div>
  );
}

type CartTotalProps = { amount: number; label?: string; className?: string };

function CartTotal({ amount, label = "Total de referencia", className }: CartTotalProps) {
  return (
    <p
      data-slot="cart-total"
      className={cn("m-0 mt-5 text-right text-[1.25rem] text-ink tabular-nums", className)}
    >
      {label}: {formatPrice(amount)}
    </p>
  );
}

export { CartRow, CartTotal };
