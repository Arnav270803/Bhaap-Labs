import type { Diet } from "../data/menu.ts";

export function formatInr(priceInr: number | null): string {
  if (priceInr === null) return "TBD";
  return `₹${priceInr}`;
}

export function formatIndex(index: number): string {
  return `No. ${String(index).padStart(2, "0")}`;
}

export function dietLabel(diet: Diet): string {
  return diet === "veg" ? "Vegetarian" : "Vegan";
}

export function proteinLabel(grams: number): string {
  return `${grams} g protein`;
}
