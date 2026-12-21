# Quillon

A launch site for an enterprise AI product, with a live agent run that stops for approval in the first screen.

Enterprise AI launch, 2026. Built by Studio Ashkora.

## Run it

```sh
npm install
npm run dev        # http://localhost:3013
```

Also available: `npm run build` (production build) and `npm run typecheck` (TypeScript). Node.js 20.9 or later.

Links to other studio apps point at their registry ports on the same host (see `packages/studio/apps.ts`).
They open only where those apps are also running locally, so this repository stands alone without them.

## What is in this repository

| Path | What it holds |
|---|---|
| `app/`, `components/`, `lib/` | the Next.js application |
| `packages/studio` | the studio name, app registry and project list (`@studio/core`) |
| `packages/config` | the shared TypeScript settings |
| `brand/` | the brand system: tokens, typography and font files, wordmark |
| `portfolio/` | the portfolio pack: description, screenshots, manifest and cover |
| `DESIGN.md` | the design system |

## Licence

Copyright (c) 2026 Studio Ashkora. All rights reserved. See [LICENSE](LICENSE).
