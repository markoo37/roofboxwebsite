import type { Product } from "@/data/products";

export type RentalPeriod = keyof Product["pricing"];

export const rentalPeriods: { key: RentalPeriod; label: string; unit: string; days: number }[] = [
  { key: "daily", label: "Napi", unit: "nap", days: 1 },
  { key: "weekly", label: "Heti", unit: "hét", days: 7 },
  { key: "monthly", label: "Havi", unit: "hónap", days: 30 },
];

/** For longer rentals: what the same days would cost at the daily rate, and the saving. */
export function priceSaving(product: Product, period: RentalPeriod) {
  const { days } = rentalPeriods.find((p) => p.key === period)!;
  if (days === 1) return null;
  const atDaily = product.pricing.daily * days;
  const percent = Math.round((1 - product.pricing[period] / atDaily) * 100);
  return percent > 0 ? { atDaily, percent } : null;
}
