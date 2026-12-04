const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

/** "$ 135.000" — Argentine peso, no decimals, non-breaking space after the sign. */
export function formatPrice(amount: number): string {
  return priceFormatter.format(amount).replace(/\s/g, " ");
}

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}
