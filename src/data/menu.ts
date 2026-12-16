import type { ThemedPhoto } from "./media.ts";
import { plates } from "./media.ts";

export type Diet = "veg" | "vegan";

export type MenuCategory = "momo" | "box" | "dip" | "other";

export interface Nutrition {
  /** Estimated grams of protein for `per`. */
  proteinG: number;
  fatG?: number;
  kcal?: number;
  /** What the numbers describe, for example "plate of 6" or "box". */
  per: string;
}

interface CatalogBase {
  id: string;
  name: string;
  diet: Diet;
  description: string;
  /** null when a selling price is not set yet. The UI shows TBD. */
  priceInr: number | null;
  nutrition: Nutrition | null;
  wrapper?: string;
  finish?: string;
}

export interface MomoItem extends CatalogBase {
  category: "momo";
  index: number;
  image: ThemedPhoto;
  nutrition: Nutrition;
  wrapper: string;
  finish: string;
  priceInr: number;
}

export interface BoxItem extends CatalogBase {
  category: "box";
  nutrition: Nutrition;
  priceInr: number;
}

export interface DipItem extends CatalogBase {
  category: "dip";
  nutrition: null;
  priceInr: null;
}

export interface OtherItem extends CatalogBase {
  category: "other";
}

export type MenuItem = MomoItem | BoxItem | DipItem | OtherItem;

export type DietFilter = "all" | Diet;

export const dietFilters: readonly { id: DietFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg" },
  { id: "vegan", label: "Vegan" },
];

/**
 * One catalog for the kitchen. Momos, boxes, and dips render from `category`.
 * A future non-momo item uses category "other" and shows beneath the index.
 */
export const catalog: readonly MenuItem[] = [
  {
    id: "paneer-tikka",
    name: "Paneer Tikka",
    category: "momo",
    index: 1,
    diet: "veg",
    description: "Paneer, hung curd, capsicum",
    wrapper: "Whole-wheat",
    finish: "Steamed",
    priceInr: 229,
    nutrition: { proteinG: 23, fatG: 18, kcal: 440, per: "plate of 6" },
    image: plates["01"],
  },
  {
    id: "palak-paneer",
    name: "Palak Paneer",
    category: "momo",
    index: 2,
    diet: "veg",
    description: "Paneer, spinach, garlic",
    wrapper: "Spinach",
    finish: "Steamed",
    priceInr: 229,
    nutrition: { proteinG: 23, fatG: 17, kcal: 410, per: "plate of 6" },
    image: plates["02"],
  },
  {
    id: "sesame-tofu",
    name: "Sesame Tofu & Greens",
    category: "momo",
    index: 3,
    diet: "vegan",
    description: "Firm tofu, cabbage, sesame oil",
    wrapper: "Spinach",
    finish: "Steamed",
    priceInr: 239,
    nutrition: { proteinG: 24, fatG: 12, kcal: 370, per: "plate of 6" },
    image: plates["03"],
  },
  {
    id: "soya-keema",
    name: "Soya Keema",
    category: "momo",
    index: 4,
    diet: "vegan",
    description: "Soya, onion, carrot, methi",
    wrapper: "Multigrain",
    finish: "Steamed",
    priceInr: 199,
    nutrition: { proteinG: 28, fatG: 6, kcal: 380, per: "plate of 6" },
    image: plates["04"],
  },
  {
    id: "sprouts-paneer",
    name: "Sprouts & Paneer",
    category: "momo",
    index: 5,
    diet: "veg",
    description: "Moong sprouts, paneer, lemon",
    wrapper: "Ragi-atta",
    finish: "Steamed",
    priceInr: 219,
    nutrition: { proteinG: 17, fatG: 12, kcal: 360, per: "plate of 6" },
    image: plates["05"],
  },
  {
    id: "rajma-chana",
    name: "Rajma-Chana",
    category: "momo",
    index: 6,
    diet: "vegan",
    description: "Rajma, kabuli chana, cumin",
    wrapper: "Multigrain",
    finish: "Steamed",
    priceInr: 199,
    nutrition: { proteinG: 19, fatG: 7, kcal: 410, per: "plate of 6" },
    image: plates["06"],
  },
  {
    id: "mushroom-tofu",
    name: "Mushroom-Tofu Umami",
    category: "momo",
    index: 7,
    diet: "vegan",
    description: "Mushroom, tofu, walnut",
    wrapper: "Whole-wheat",
    finish: "Pan-seared",
    priceInr: 249,
    nutrition: { proteinG: 22, fatG: 16, kcal: 390, per: "plate of 6" },
    image: plates["07"],
  },
  {
    id: "beet-paneer",
    name: "Beetroot Paneer-Matar",
    category: "momo",
    index: 8,
    diet: "veg",
    description: "Paneer, green peas, ginger",
    wrapper: "Beetroot",
    finish: "Steamed",
    priceInr: 229,
    nutrition: { proteinG: 22, fatG: 16, kcal: 430, per: "plate of 6" },
    image: plates["08"],
  },
  {
    id: "veg-power-box",
    name: "Veg Power Box",
    category: "box",
    diet: "veg",
    description: "3 Paneer Tikka, 3 Sesame Tofu, 3 Soya Keema, sprout salad, 2 dips",
    priceInr: 369,
    // Kitchen figure for the packed box, including the sprout salad.
    nutrition: { proteinG: 46, per: "box" },
  },
  {
    id: "tasting-box",
    name: "Tasting Box",
    category: "box",
    diet: "veg",
    description:
      "2 each of Paneer Tikka, Palak Paneer, Sesame Tofu, Soya Keema, Mushroom-Tofu and Beetroot Paneer-Matar, all 4 dips",
    priceInr: 449,
    // Two pieces of each plate: (2/6) × (23+23+24+28+22+22) = 47.3 g, shown as 47.
    nutrition: { proteinG: 47, per: "box" },
  },
  {
    id: "peanut-sesame",
    name: "Peanut-Sesame",
    category: "dip",
    diet: "vegan",
    description: "Roasted peanut, white til, lemon",
    priceInr: null,
    nutrition: null,
  },
  {
    id: "mint-hung-curd",
    name: "Mint Hung-Curd",
    category: "dip",
    diet: "veg",
    description: "Thick curd, pudina, roasted jeera",
    priceInr: null,
    nutrition: null,
  },
  {
    id: "roasted-tomato-garlic",
    name: "Roasted Tomato-Garlic",
    category: "dip",
    diet: "vegan",
    description: "Fire-roasted tomato, Kashmiri chilli",
    priceInr: null,
    nutrition: null,
  },
  {
    id: "til-flax-achar",
    name: "Til-Flax Achar",
    category: "dip",
    diet: "vegan",
    description: "Toasted sesame, flaxseed, timur",
    priceInr: null,
    nutrition: null,
  },
];

export const momos: readonly MomoItem[] = catalog.filter(
  (item): item is MomoItem => item.category === "momo",
);

export const boxes: readonly BoxItem[] = catalog.filter(
  (item): item is BoxItem => item.category === "box",
);

export const dips: readonly DipItem[] = catalog.filter(
  (item): item is DipItem => item.category === "dip",
);

export const otherItems: readonly OtherItem[] = catalog.filter(
  (item): item is OtherItem => item.category === "other",
);

export const proteinRange = {
  min: Math.min(...momos.map((item) => item.nutrition.proteinG)),
  max: Math.max(...momos.map((item) => item.nutrition.proteinG)),
};

const countWords = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
] as const;

export function countWord(count: number): string {
  return countWords[count] ?? String(count);
}

export function heroLede(): string {
  return `${countWord(momos.length)} vegetarian momos built around protein. Whole-grain wrappers, fillings weighed to the gram, nothing deep-fried.`;
}

export function specimenTitle(): string {
  return `${countWord(momos.length)} specimens`;
}

export const plateEstimateNote =
  "Protein is estimated per plate of six, from standard nutrition tables. One dip included.";

export const boxEstimateNote = "Box protein is a kitchen estimate for the box as packed.";

export const processSteps = [
  {
    id: "weigh",
    index: "01",
    name: "Weigh",
    detail:
      "Every filling is weighed to the gram, about 22 g a momo, so every plate matches its numbers.",
  },
  {
    id: "fold",
    index: "02",
    name: "Fold",
    detail: "Wrappers of whole wheat, ragi, multigrain, spinach or beetroot, rolled fresh each day.",
  },
  {
    id: "steam",
    index: "03",
    name: "Steam",
    detail:
      "Steamed, never deep-fried. The pan-seared ones get one teaspoon of olive or sesame oil.",
  },
] as const;
