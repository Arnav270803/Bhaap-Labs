/**
 * Order links and site identity.
 * Swap the Swiggy and Zomato URLs for the Palam kitchen's own listings.
 * They currently point at each app's homepage.
 */
export const orderLinks = {
  swiggy: "https://www.swiggy.com/",
  zomato: "https://www.zomato.com/",
} as const;

export const site = {
  name: "Bhaap Labs",
  mark: "भाप",
  place: "Palam, New Delhi",
  year: 2026,
} as const;

/** Keep in sync with the inline script in index.html. */
export const themeStorageKey = "bhaap-theme";

export const themeColor = {
  light: "#F4F1EA",
  dark: "#141311",
} as const;
