import type { ProductSummary } from "@/types/catalog";
const currency = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});
export const money = (cents: number) => currency.format(cents / 100);
export function range(p: ProductSummary) {
  if (p.minPriceCents === null) return "Precio por confirmar";
  return p.maxPriceCents !== null && p.maxPriceCents !== p.minPriceCents
    ? money(p.minPriceCents) + " – " + money(p.maxPriceCents)
    : money(p.minPriceCents);
}
export const collectionLink = (slug: string) =>
  "/products?category=" + encodeURIComponent(slug);
