# 0001. Rationale: Next.js Storefront and Hybrid 3D Stack

## Context

The existing storefront lives in a single self contained HTML prototype (`twel_ve_interactive_3d_fragrance_storefront.html`) covering 12 extrait de parfum editions priced in INR, a scroll and press liquid pour hero, an interactive crystal bottle studio with drag physics, spray mist particles, custom glass monogramming, and direct WhatsApp ordering. The goal is to convert this experience into a production Next.js storefront that loads quickly, works reliably from narrow mobile screens to wide desktops, supports keyboard navigation and reduced motion preferences, and tracks funnel interactions.

Several practical forces shape this choice. All 12 perfumes come from fixed local catalog data with no login, shopping cart, or backend database in the initial scope, so server infrastructure should stay minimal. At the same time, the storefront relies heavily on rich visual motion (rising liquid waves and an interactive crystal bottle), which creates a natural tension between 3D visual fidelity and mobile Core Web Vitals (page speed and layout stability metrics). The target team wants a unified, authentic 3D WebGL experience built with strict type safety and automated mobile and desktop browser checks.

Choosing the core stack now locks in rendering boundaries, styling primitives, package tooling, and test runners before scaffolding. Without an explicit stack decision, later features risk mixing incompatible styling systems, shipping oversized initial JavaScript bundles, or colliding on WebGL context limits on mobile browsers.

## Options considered

### Option 1: Next.js App Router with Canvas 2D Pour Hero and Three.js / React Three Fiber Studio (Recommended)

Use Next.js App Router (15 or 16) on React 19 with strict TypeScript, Bun (running standard Node scripts), Tailwind CSS v4 (`@tailwindcss/postcss` and CSS first `@theme` tokens), React Context for shared storefront state, lightweight HTML5 Canvas 2D for the opening liquid pour hero, and `@react-three/fiber` v9+ (`three` + `@types/three`) exclusively for the 3D crystal flacon studio. Static Server Components (`src/app/layout.tsx`, `src/app/page.tsx`) render the shell, typography, and runtime server config immediately, while `'use client'` island wrappers dynamically load the 3D studio (`ssr: false`) with an SVG crystal fallback and pause WebGL when scrolled offscreen.

**Pros**:
- Delivers true 3D crystal bottle geometry and lighting in the studio while keeping the opening pour hero instant and synchronized with DOM wave clipping (basis: Core Web Vitals optimization and progressive enhancement).
- Aligns React 19 with `@react-three/fiber` v9+ and Tailwind CSS v4 out of the box without legacy peer dependency workarounds.
- Avoids external state libraries and backend databases while giving `jsdom` Vitest and headless WebGL Playwright coverage across mobile, tablet, and desktop viewports.

**Cons**:
- Maintains two distinct graphics pipelines (Canvas 2D in the hero, Three.js WebGL in the studio) rather than a single rendering API.
- Adds WebGL library weight and GPU memory demand in the studio view, requiring `dpr` clamping, transmission pass limits, and reduced motion fallbacks on mobile devices.

### Option 2: Next.js App Router with Modular Canvas 2D Engine

Port the prototype's custom HTML5 Canvas 2D physics and procedural bottle renderer directly into Next.js TypeScript modules, using React Server Components, Tailwind CSS, and `next/font/google`, with zero WebGL dependencies.

**Pros**:
- Ships the smallest possible JavaScript bundle with instant startup and minimal mobile battery draw (basis: minimal client JavaScript footprint practice).
- Requires almost no 3D shader or geometry modeling rework from the existing HTML file.

**Cons**:
- Remains a simulated 2.5D projection rather than true 3D crystal geometry, limiting realistic glass refraction, camera orbit, and lighting depth.
- Does not establish a real WebGL pipeline if richer 3D bottle angles or custom models are added later.

### Option 3: Static Export Next.js App with Client Side Rendering

Build a pure static export (`output: 'export'`) Next.js application using CSS Modules and client side rendering across the page, skipping server features and Tailwind CSS.

**Pros**:
- Deploys as plain files to any static CDN host with zero Node runtime requirements.
- Mirrors the existing single page HTML architecture with minimal mental translation.

**Cons**:
- Opts out of Next.js server capabilities and image or analytics route handlers if future slices need them.
- CSS Modules ported straight from the prototype add manual media query boilerplate across responsive breakpoints compared to utility classes.

## Rationale

This hybrid rendering split directly resolves the core tension in Context: delivering authentic WebGL 3D bottle geometry without stalling above the fold Largest Contentful Paint or breaking DOM typography clipping (basis: Islands architecture and progressive enhancement). Keeping the opening liquid pour hero on lightweight Canvas 2D lets the first screen become interactive immediately while sharing exact wave height math with the clipped white hero layer and floating navbar submersion. Reserving Three.js and React Three Fiber (`@react-three/fiber` v9+ with `three` and `@types/three`, keeping helper libraries out until needed) exclusively for the below the fold crystal flacon studio limits the app to one WebGL context, avoids shader compilation delay on initial load, and lets `'use client'` island loaders render an SVG crystal placeholder until scrolled near view (basis: Core Web Vitals optimization).

Locking in the boundary and tooling details now prevents scaffolding guesswork. Keeping `src/app/layout.tsx` and `src/app/page.tsx` as Server Components while isolating `next/dynamic(..., { ssr: false })` and `<StorefrontProvider>` inside `'use client'` boundaries satisfies Next.js App Router rules cleanly, and reading `process.env.WHATSAPP_PHONE || process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '919876543210'` in `page.tsx` avoids build time baking of contact details across portable Node or container deployments. Using Bun for fast package installs (`bun.lock`) and script execution without `--bun` keeps `next` running on Node 20+ (`engines.node`) so Turbopack and Playwright headless Chromium WebGL checks (`--use-gl=angle`, `--use-angle=swiftshader`, `--enable-webgl`) work reliably.

## References

**Project sources**:
- `twel_ve_interactive_3d_fragrance_storefront.html`: original storefront prototype defining the 12 INR scents, pour chapters, bottle mechanics, and WhatsApp order format.
- `docs/scope/scope.md`: Journey build approach, Alpha default workflow with `Beta` tier on `Stack & architecture`, and deferred capabilities.

**Practices & standards**:
- Islands architecture and progressive enhancement (server rendered HTML shell before interactive client islands).
- Core Web Vitals optimization (zero layout shift via self hosted fonts, dynamic loading and offscreen pausing for heavy WebGL bundles).
