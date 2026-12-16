# Bhaap Labs

Landing site for Bhaap Labs, a vegetarian cloud kitchen in Palam, New Delhi. Steamed momos, sold on Swiggy and Zomato.

## Stack

- [React 19](https://react.dev) and TypeScript
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`. Theme tokens live in `@theme` in `src/index.css`. There is no `tailwind.config.js`.
- [Motion](https://motion.dev), imported from `motion/react`
- [Oxlint](https://oxc.rs)

Fonts are self-hosted with `@fontsource` (Inter, Shippori Mincho, JetBrains Mono, Tiro Devanagari Hindi).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Strict type-check (`tsc -b`), then production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Oxlint |

Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Where to edit

- **Menu, nutrition, prices, dips, boxes** — `src/data/menu.ts`. One typed catalog. Momos, boxes, and dips render from `category`. A future item that is not a momo uses `category: "other"` and appears under the index. Protein figures are estimates per plate of six, and the page says so. Keep that wording: a stronger protein claim is not allowed.
- **Swiggy and Zomato links, kitchen name, place, year** — `src/config.ts`. The order buttons currently open each app's homepage. Replace them with the Palam listing URLs.
- **Colours and type** — `src/index.css`. Light mode is the Ink palette. Dark mode overrides those tokens with the Brass palette on `html[data-theme="dark"]`.
- **Photos** — `public/media`, referenced from `src/data/media.ts`. Each plate has a light and a dark file in AVIF and WebP. The hero, box, and dips images follow the same pattern.

## Theme

First-time visitors get the dark Brass theme. A saved choice in `localStorage` key `bhaap-theme` wins over that default, including an explicit light choice. The operating system colour scheme is not consulted. The inline script in `index.html` and `themeStorageKey` in `src/config.ts` must stay in sync, and the dark hex in that script must match `themeColor.dark`. The toggle writes the choice back to `localStorage`. Dark mode swaps the Brass palette and the `d-*` photographs. The layout stays the same.

## Images

Originals were exported to AVIF and WebP at the widths the layout actually uses (plates 512 and 1024, hero and dips 768 and 1280, box 768 and 1152). Pages pick a source with `srcset`. Below-the-fold images are lazy. An unused alternate hero (`p-hero-sage`) was left out of the site.
