# twel:ve — Interactive 3D Fragrance Storefront

Architectural extrait de parfum storefront built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and lightweight **HTML5 Canvas 2D** physics.

## Features

- **Perfume Page Loader**: Lightweight CSS-animated crystal flacon veil shown briefly on initial load while fonts and client islands initialize.
- **Scroll & Hold Liquid Pour Hero**: Canvas 2D rising liquid wave synchronized with clipped dual-layer typography across 3 fragrance chapters, offscreen `IntersectionObserver` pausing, and `prefers-reduced-motion` support.
- **Interactive 3D Crystal Flacon Studio**: High-DPI sculpted crystal flacon ported faithfully from the prototype with gravity-leveled water slosh physics, brushed cuboid cap uncapping, atomizer mist burst + Web Audio hiss, `1.4×` zoom, clickable olfactory pyramid notes, live glass monogramming, and `10 ml` / `50 ml` INR pricing.
- **Perfume Collection & Filtering**: Responsive 12-scent catalog with family filters, per-card size toggles, one-tap 3D inspection, and prefilled WhatsApp ordering.
- **Glass/Liquid About & Modern Footer**: Translucent glassmorphic compounding section synced to the active perfume tone, paired with a slate-obsidian architectural footer.
- **Privacy-Safe Funnel Analytics**: Non-blocking client event tracking posted to `/api/events`.

## Folder Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── events/route.ts      # Funnel analytics endpoint (POST /api/events)
│   │   └── health/route.ts      # Container healthcheck endpoint (GET /api/health)
│   ├── globals.css              # Tailwind v4 tokens & loader animations
│   ├── layout.tsx               # Fonts (Bodoni Moda, Cormorant Garamond, Inter) & metadata
│   └── page.tsx                 # Static entry resolving storefront configuration
├── components/
│   ├── about/                   # Glass/liquid compounding house About Us section
│   ├── catalog/                 # Filterable 12-perfume product grid
│   ├── hero/                    # Canvas 2D scroll & hold liquid pour hero
│   ├── layout/                  # Floating pill navbar & modern animated footer
│   ├── loader/                  # Perfume bottle initial load veil
│   └── studio/                  # Crystal flacon renderer, canvas loader & studio controls
├── context/                     # Shared React storefront state & hooks
├── data/                        # 12 twel:ve perfumes, families & pour chapters
└── lib/                         # Config, INR/WhatsApp formatting, audio & analytics
```

## Quick Start (Local)

See [SETUP.md](SETUP.md) for full sharing, `npm` fallback, and troubleshooting guidelines.

Prerequisites: **Node.js 20+** and **Bun** (`>= 1.1`).

```bash
cp .env.example .env.local
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Run with Docker (Recommended for Sharing)

Build and run the production standalone container:

```bash
docker build -t twel-ve-storefront .
docker run -d -p 3000:3000 -e WHATSAPP_PHONE=919876543210 --name twel-ve twel-ve-storefront
```

Or using Docker Compose:

```bash
docker compose up --build -d
```

To share the container image directly without rebuilding:

```bash
docker save -o twel-ve-storefront.tar twel-ve-storefront
# On recipient machine:
docker load -i twel-ve-storefront.tar
docker run -d -p 3000:3000 -e WHATSAPP_PHONE=919876543210 twel-ve-storefront
```

## Scripts

| Command | Purpose |
|---|---|
| `bun run dev` | Start Next.js development server |
| `bun run build` | Create optimized standalone production build |
| `bun run start` | Serve production build locally |
| `bun run typecheck` | Run strict TypeScript checking (`tsc --noEmit`) |
| `bun run lint` | Run Next.js ESLint checks |
| `bun run test` | Run Vitest unit & component suite (`jsdom`) |
