export interface PhotoSource {
  src: string;
  width: number;
}

export interface Photo {
  alt: string;
  width: number;
  height: number;
  avif: readonly PhotoSource[];
  webp: readonly PhotoSource[];
}

export interface ThemedPhoto {
  light: Photo;
  dark: Photo;
}

const plateWidths = [512, 1024] as const;

function makePhoto(
  name: string,
  alt: string,
  widths: readonly number[],
  width: number,
  height: number,
): Photo {
  return {
    alt,
    width,
    height,
    avif: widths.map((entry) => ({ src: `/media/${name}-${entry}.avif`, width: entry })),
    webp: widths.map((entry) => ({ src: `/media/${name}-${entry}.webp`, width: entry })),
  };
}

function plate(id: string, lightAlt: string, darkAlt: string): ThemedPhoto {
  return {
    light: makePhoto(`${id}-light`, lightAlt, plateWidths, 1024, 1024),
    dark: makePhoto(`${id}-dark`, darkAlt, plateWidths, 1024, 1024),
  };
}

export function srcSet(sources: readonly PhotoSource[]): string {
  return sources.map((source) => `${source.src} ${source.width}w`).join(", ");
}

export const plates = {
  "01": plate(
    "m-01",
    "Three paneer tikka momos dusted with red spice on a pale plate",
    "Three paneer tikka momos dusted with red spice on a dark plate",
  ),
  "02": plate(
    "m-02",
    "Three spinach-green palak paneer momos on a pale plate",
    "Three spinach-green palak paneer momos on a dark plate",
  ),
  "03": plate(
    "m-03",
    "Three green sesame tofu momos topped with sesame seeds on a pale plate",
    "Three green sesame tofu momos topped with sesame seeds on a dark plate",
  ),
  "04": plate(
    "m-04",
    "Three speckled soya keema momos on a pale plate",
    "Three speckled soya keema momos on a dark plate",
  ),
  "05": plate(
    "m-05",
    "Three brown sprouts and paneer momos with a small pile of sprouts on a pale plate",
    "Three brown sprouts and paneer momos with a small pile of sprouts on a dark plate",
  ),
  "06": plate(
    "m-06",
    "Three speckled rajma-chana momos with a cilantro leaf on a pale plate",
    "Three speckled rajma-chana momos with a cilantro leaf on a dark plate",
  ),
  "07": plate(
    "m-07",
    "Three pan-seared mushroom and tofu momos with browned pleats on a pale plate",
    "Three pan-seared mushroom and tofu momos with browned pleats on a dark plate",
  ),
  "08": plate(
    "m-08",
    "Three beetroot-pink paneer momos on a pale plate",
    "Three beetroot-pink paneer momos on a dark plate",
  ),
} as const;

export const heroImage: ThemedPhoto = {
  light: makePhoto(
    "hero-light",
    "Bamboo steamer of green, beige, and beet-pink momos on linen, with steam rising",
    [768, 1280],
    1280,
    720,
  ),
  dark: makePhoto(
    "hero-dark",
    "Three steamed momos on a dark stone plate beside a brass spoon, with steam rising",
    [768, 1280],
    1280,
    720,
  ),
};

export const boxImage: ThemedPhoto = {
  light: makePhoto(
    "box-light",
    "Fibre tray holding nine steamed momos, sprout salad, and two chutneys",
    [768, 1152],
    1152,
    864,
  ),
  dark: makePhoto(
    "box-dark",
    "Black bento tray holding eight steamed momos, sprout salad, and two chutneys",
    [768, 1152],
    1152,
    864,
  ),
};

export const dipsImage: Photo = makePhoto(
  "dips",
  "Four dips in a row: peanut-sesame, mint hung-curd, roasted tomato-garlic, and til-flax achar",
  [768, 1280],
  1280,
  720,
);

export const methodImage: ThemedPhoto = plates["03"];
