# sudo-another-portfolio

A terminal-inspired portfolio for **Mandip Gautam (SKLTN)** — OLED black, electric lime, monospace typography, sharp corners, zero animation libraries.

## Features

- **Interactive terminal** in the hero — try `help`, `whoami`, `education`, `projects`, `sudo`
- Keyboard navigation: `j` / `k` move between sections, `/` focuses the terminal
- Full `prefers-reduced-motion` support
- No UI framework, no animation library — CSS transforms + `IntersectionObserver` only
- ~68 KB gzipped total

## Stack

- [React](https://react.dev) 19 + [Vite](https://vite.dev) 8
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
- [oxlint](https://oxc.rs) for linting

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173/

## Editing content

All site content lives in one file: [`src/data.js`](src/data.js) — name, skills, projects, experience, interests, contact details. Update it and the whole site follows.

## Scripts

| Command          | What it does              |
| ---------------- | ------------------------- |
| `npm run dev`    | Start the dev server      |
| `npm run build`  | Production build → `dist` |
| `npm run lint`   | Run oxlint                |
| `npm run preview`| Preview the production build |

## License

MIT
