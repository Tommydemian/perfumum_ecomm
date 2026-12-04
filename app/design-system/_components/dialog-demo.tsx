"use client";

import * as React from "react";
import Image from "next/image";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CartRow, CartTotal } from "@/components/brand/cart-row";
import { Eyebrow } from "@/components/brand/eyebrow";
import { formatPrice } from "@/lib/format";
import { products, WHATSAPP_URL } from "@/lib/catalog";

const refill = products.find((product) => product.id === 2)!;
const fragrances = ["Gardenia", "Orange Santal", "Hojas de Higo"];

type BagItem = { key: number; variant: string };

/**
 * Product detail dialog followed by the bag dialog. Exercises select,
 * inline error, notice, primary action and cart rows together.
 */
function ProductDialogDemo() {
  const [detailOpen, setDetailOpen] = React.useState(false);
  const [bagOpen, setBagOpen] = React.useState(false);
  const [variant, setVariant] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [bag, setBag] = React.useState<BagItem[]>([]);
  const [pending, startTransition] = React.useTransition();

  function addToBag() {
    if (!variant) {
      setError("Elegí la fragancia antes de agregarla.");
      return;
    }
    setError(null);
    startTransition(() => {
      setBag((items) => [...items, { key: Date.now(), variant }]);
      setDetailOpen(false);
      setBagOpen(true);
    });
  }

  const total = bag.length * refill.price;

  return (
    <div className="flex flex-wrap gap-2.5">
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogTrigger render={<Button variant="outline" />}>
          Abrir ficha de producto
        </DialogTrigger>
        <DialogContent>
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-8">
            <div className="relative h-52 bg-surface-2 sm:h-auto sm:min-h-80">
              <Image
                src={refill.image}
                alt={refill.name}
                fill
                sizes="(max-width: 640px) 90vw, 400px"
                className="packshot"
              />
            </div>
            <div className="min-w-0">
              <Eyebrow className="mb-3">{refill.kind}</Eyebrow>
              <DialogTitle className="mb-3">{refill.name}</DialogTitle>
              <DialogDescription>{refill.description}</DialogDescription>
              <p className="m-0 mt-2 text-body-sm text-ink tabular-nums">
                {formatPrice(refill.price)} · precio de referencia
              </p>
              <p className="m-0 mt-2 text-body-sm text-ink-soft">
                <strong className="font-semibold text-ink">Compatible con LampBue.</strong> No
                usar como recarga de difusor de varas, textil ni equipo electrónico.
              </p>

              <Label htmlFor="dialog-variant" className="mt-5 mb-2.5">
                Fragancia
              </Label>
              <Select
                items={fragrances.map((f) => ({ value: f, label: f }))}
                value={variant}
                onValueChange={(value) => {
                  setVariant(value);
                  if (value) setError(null);
                }}
              >
                <SelectTrigger id="dialog-variant" aria-invalid={error ? true : undefined}>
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
              {error ? (
                <Alert variant="error" className="mt-2">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              ) : null}
              <Alert className="mt-3">
                <AlertDescription>
                  Opciones ilustrativas. Disponibilidad a confirmar al integrar el catálogo.
                </AlertDescription>
              </Alert>

              <Button className="mt-4 w-full" onClick={addToBag} aria-busy={pending}>
                {pending ? "Agregando…" : "Agregar a mi bolsa"}
                <span aria-hidden="true">→</span>
              </Button>
              <Button
                variant="text-link"
                className="mt-4"
                render={<a href={WHATSAPP_URL} target="_blank" rel="noopener" />}
              >
                Consultar este producto con una asesora <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={bagOpen} onOpenChange={setBagOpen}>
        <DialogTrigger render={<Button variant="ghost" />}>
          Abrir bolsa ({bag.length})
        </DialogTrigger>
        <DialogContent>
          <Eyebrow>Tu selección</Eyebrow>
          <DialogTitle>Tu bolsa</DialogTitle>
          {bag.length > 0 ? (
            <div>
              {bag.map((item) => (
                <CartRow
                  key={item.key}
                  name={refill.name}
                  detail={item.variant}
                  price={refill.price}
                  image={refill.image}
                  onRemove={() => setBag((items) => items.filter((i) => i.key !== item.key))}
                />
              ))}
              <CartTotal amount={total} />
            </div>
          ) : (
            <DialogDescription>
              Tu bolsa está vacía. Encontrá tu próximo aroma en la selección.
            </DialogDescription>
          )}
          <Alert>
            <AlertDescription>
              Simulación sin pago. En la tienda final, acá sigue el checkout con stock y precio
              actualizados.
            </AlertDescription>
          </Alert>
          <Button variant="outline" className="w-fit" onClick={() => setBagOpen(false)}>
            Seguir explorando
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { ProductDialogDemo };
