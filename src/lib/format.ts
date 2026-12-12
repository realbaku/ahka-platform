const euro = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2 });

/** 300 -> "€ 3", 1399 -> "€ 13,99" */
export function formatEuro(cents: number): string {
  return euro.format(cents / 100);
}
