# InventoriMan Website

Multi-page Next.js App Router website for **InventoriMan** — the offline-first desktop POS, 12-mode adaptive inventory engine, Wi-Fi phone scanner, and mobile owner companion app.

## Pages

- `/` — Interactive 3D desktop + mobile hero stage, 30s product showcase video, core differentiators, live app screen switcher, and mobile teaser
- `/features` — Filterable module explorer backed by real workspace captures
- `/industries` — Interactive 12-mode & Custom Hybrid capability simulator
- `/why-us` — Architectural comparison vs. cloud-only web POS and legacy offline POS
- `/mobile` — Mobile Owner Companion app showcase and sync flow
- `/trial` — Global early-access free trial onboarding (`POST /api/trial`)

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
