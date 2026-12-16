# 0001. Next.js Storefront and Hybrid 3D Stack

**Date**: 2026-12-11
**Status**: In Progress

## Summary

This decision sets the core technology stack to convert the `twel:ve` interactive fragrance HTML file into a fast, responsive Next.js application. We will pair a static server rendered page shell (instant initial HTML with zero database overhead) and a lightweight Canvas 2D liquid pour opening (instant first paint and exact text clipping) with a dynamically loaded Three.js and React Three Fiber studio (WebGL 3D crystal bottle geometry in React) below the fold. Using React 19, TypeScript, Tailwind CSS v4, built in font optimization, Bun, and Vitest plus Playwright keeps builds fast and reliable across phones, tablets, and desktops.

## Decision

**Chosen option**: Option 1: Next.js App Router with Canvas 2D Pour Hero and Three.js / React Three Fiber Studio

Adopt a single repository Next.js App Router monolith (React 19, strict TypeScript, `src/` layout with `@/*` path aliases) managed with Bun on Node 20+, combining static Server Components and `next/font/google` typography with a lightweight Canvas 2D pour hero, a dynamically loaded `@react-three/fiber` v9+ 3D flacon studio, Tailwind CSS v4, React Context state, and Vitest (`jsdom`) plus Playwright verification.

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Proposed stack

| Layer | Choice | Reason |
|---|---|---|
| Language | TypeScript (strict mode, `src/` with `@/*` alias) | Catches catalog schema, shader uniform, and WhatsApp URL bugs at compile time with clean imports across `src/app/`, `src/components/`, `src/data/`, `src/lib/`, and `src/context/`. |
| Package manager and runtime | Bun (`bun.lock`) invoking Next.js on Node 20+ (`engines.node`) | Gives fast local installs and scripts without `--bun` worker quirks in Turbopack or Playwright. |
| Framework and rendering | Next.js App Router (15 or 16) on React 19 (`layout.tsx` and `page.tsx` Server Components, `'use client'` island wrappers) | Renders editorial HTML and server config immediately while isolating `next/dynamic(..., { ssr: false })` client boundaries legally. |
| Styling and responsive layout | Tailwind CSS v4 (`@tailwindcss/postcss` and CSS first `@theme` tokens in `globals.css`) | Gives concise responsive utilities from 320 px phones to wide desktops alongside custom tokens for glass blur and wave masks. |
| Typography | `next/font/google` (`Bodoni Moda`, `Cormorant Garamond`, `Inter`) | Self hosts display and body fonts at build time for zero layout shift and zero external font network blocking. |
| Pour hero graphics | Lightweight HTML5 Canvas 2D with CSS `clip-path` | Delivers instant above the fold interactivity and exact JS wave height synchronization for inverted text and navbar submersion. |
| 3D flacon studio | Three.js (`three`, `@types/three`) with `@react-three/fiber` v9+ and procedural geometry | Powers true 3D crystal flacon geometry for React 19, dynamically loaded with an SVG fallback, `dpr` clamping, and offscreen pause. |
| Client state | React Context with typed hooks inside a `'use client'` provider | Shares selected scent, monogram, volume, and catalog filter across islands without turning `layout.tsx` into a client module. |
| Configuration | Server read runtime config (`WHATSAPP_PHONE` with `NEXT_PUBLIC_WHATSAPP_PHONE` and `'919876543210'` fallbacks) | Prevents build time env locking on portable Node/Docker builds while remaining overridable per environment. |
| Hosting target | Portable Next.js build (Vercel or any Node/Next.js host) | Keeps standard Next.js server output with zero proprietary hosting lock in while ready for managed edge hosting. |
| Lint and verification | Next ESLint flat config baseline, Vitest (`jsdom`), and Playwright (headless SwiftShader/ANGLE WebGL flags) | Provides runnable type, lint, hook/logic unit checks, and real multi viewport WebGL verification from Feature 1 onward. |

## Consequences

**Positive**:
- True WebGL 3D bottle geometry elevates the flacon studio while Canvas 2D keeps the opening pour hero instant and smooth.
- Single WebGL context below the fold avoids mobile GPU context exhaustion and eliminates hero shader compilation lag.
- Server rendered config passing, React 19 / R3F v9 alignment, and Tailwind v4 remove ambiguity for scaffolding and downstream specs.

**Negative / tradeoffs**:
- Maintaining Canvas 2D for the pour hero and Three.js for the studio means two separate rendering implementations in the codebase.
- Three.js and React Three Fiber still add significant client bundle size for the studio island, and expensive glass effects like `MeshPhysicalMaterial` transmission passes must be bounded or approximated to keep mobile frame rates smooth.
- `next/font/google` fetches font assets during `next build`, so network restricted build environments require cached fonts or build access.

**Neutral**:
- Procedural Three.js bottle geometry means initial visuals are authored in TypeScript and materials; switching to sculpted `.glb` models later will only require adding a compressed loader inside the studio component.
- Downstream `AGENTS.md` tooling capture (`/audit`) will refine formatting, pre commit checks, and CI scripts around this `src/` layout and Bun plus Node setup.

## Follow-up

- [ ] Record declined Agent Skills and MCP discovery for Next.js, Tailwind CSS, Three.js, React Three Fiber, Vitest, and Playwright in root `AGENTS.md` under `Declined:` during `/audit` so future specs do not ask again.
- [ ] Confirm and set the production `WHATSAPP_PHONE` environment variable before public launch.
- [ ] Note `next/font/google` build time network dependency and Playwright WebGL headless flags in root `AGENTS.md` during `/audit`.
