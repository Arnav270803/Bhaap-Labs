export const navLinks = [
  { id: "menu", label: "Menu" },
  { id: "method", label: "Method" },
  { id: "boxes", label: "Boxes" },
  { id: "order", label: "Order" },
] as const;

export const sectionIds: readonly string[] = navLinks.map((link) => link.id);
