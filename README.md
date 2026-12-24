# sudo-another-portfolio

A terminal-inspired portfolio for **Mandip Gautam (SKLTN)** — OLED black, electric lime, monospace type.

Live at [sudo-another-portfolio.vercel.app](https://sudo-another-portfolio.vercel.app)

## Features

- **Working terminal** in the hero: `ls`, `cat aurora`, `open aurora`, `cd projects`, with history and tab completion
- Keyboard navigation: `j` / `k` move between sections, `1`–`5` jump to one, `/` focuses the terminal and `Esc` leaves it
- `prefers-reduced-motion` support
- No UI framework and no animation library

## Stack

- [React](https://react.dev) 19 + [Vite](https://vite.dev) 8
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/), self-hosted through Fontsource
- [oxlint](https://oxc.rs) for linting

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173/

## Editing content

Almost everything lives in [`src/data.js`](src/data.js): projects, skills, experience and contact details. The page and the terminal both read from it. The longer paragraphs are in `src/components/About.jsx` and `Contact.jsx`.

- Links and the email are hidden while they are `''`.
- Project screenshots go in `src/assets`.
- The page title, description and share image (`public/og.png`) are set in `index.html`.

## Scripts

| Command          | What it does              |
| ---------------- | ------------------------- |
| `npm run dev`    | Start the dev server      |
| `npm run build`  | Production build → `dist` |
| `npm run lint`   | Run oxlint                |
| `npm run preview`| Preview the production build |

## License

MIT
