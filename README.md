# Bhaap Labs

The Bhaap Labs front-end.

## Stack

- [React 19](https://react.dev) with [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for the dev server and production builds
- [Tailwind CSS v4](https://tailwindcss.com) through `@tailwindcss/vite`. There is no `tailwind.config.js`: customize the theme with `@theme` in `src/index.css`.
- [Motion](https://motion.dev) for animation, imported from `motion/react`
- [Oxlint](https://oxc.rs) for linting

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Scripts

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload             |
| `npm run build`   | Type-check, then build for production to `dist/` |
| `npm run preview` | Serve the production build locally               |
| `npm run lint`    | Lint the code with Oxlint                        |

## License

MIT. See [LICENSE](LICENSE).
