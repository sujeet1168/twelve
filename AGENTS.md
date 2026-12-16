# twel:ve Architectural Fragrance Storefront

Static-first Next.js 16 storefront converted from `twel_ve_interactive_3d_fragrance_storefront.html` with interactive Canvas 2D liquid pour physics, sculpted 3D crystal flacon studio, 12-edition filterable catalog, glassmorphic About Atelier section, and WhatsApp concierge ordering.

## Stack & Key Files
- **Framework**: Next.js 16.5.1 (App Router, `output: "standalone"`), React 19.3.1, TypeScript 5 (`strict`), Tailwind CSS 4.
- **Static entry & data**: `src/app/page.tsx` (`○ /` static prerender), `src/data/perfumes.ts` (12 static extrait editions, families, chapters), `src/context/storefront-context.tsx`.
- **UI modules**: `src/components/loader/perfume-loader.tsx`, `src/components/layout/` (`floating-nav.tsx`, `site-footer.tsx`), `src/components/hero/pour-hero.tsx`, `src/components/studio/` (`flacon-renderer.ts`, `flacon-scene.tsx`, `flacon-studio.tsx`), `src/components/catalog/perfume-catalog.tsx`, `src/components/about/about-atelier.tsx`.
- **Utilities & endpoints**: `src/lib/` (`config.ts`, `format.ts`, `audio.ts`, `analytics.ts`), `src/app/api/health/route.ts`, `src/app/api/events/route.ts`.

## Commands
- `bun run dev` / `npm run dev` — local development server on port 3000
- `bun run build` / `npm run build` — production standalone build (fetches `next/font/google` weights)
- `bun run start` / `npm run start` — run built app locally
- `bun run typecheck` — strict TypeScript check (`tsc --noEmit`)
- `bun run lint` — Next.js ESLint check
- `bun run test` — Vitest unit & component tests (`jsdom` 26.1.0 pinned for Node 20+)
- `docker compose up --build -d` — run production standalone container (`GET /api/health`)

## Project Rules
- Keep storefront data static and modular with no database dependency.
- Preserve `twel_ve_interactive_3d_fragrance_storefront.html` untouched as reference prototype.
- Keep animations responsive to `prefers-reduced-motion: reduce` and Canvas loops paused offscreen.
- Avoid upgrading `jsdom` past `26.x` while local `engines.node` supports Node 20 (`20.20.2`).

## Agent Decisions
- Declined: Playwright E2E tooling (`@playwright/test`, `e2e/`, `playwright.config.ts`) — excluded per user instruction; use Vitest (`jsdom`) and live browser checks instead.
- Declined: Three.js / WebGL bottle mesh rewrite — Canvas 2D renderer in `flacon-renderer.ts` faithfully preserves the prototype crystal geometry and water slosh.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
