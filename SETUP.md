# Project Sharing & Setup Guidelines (`twel:ve`)

Follow this guide when sharing or setting up the project **without `node_modules` or `.next`**.

---

## 1. Before Sharing the Folder (Sender Checklist)

Exclude generated dependencies and build caches so the archive stays small (~1–2 MB instead of 500+ MB):

- **Exclude**:
  - `node_modules/`
  - `.next/`
  - `.env.local` (never share personal/production credentials)
  - `tsconfig.tsbuildinfo`
  - Optional: `twel_ve_interactive_3d_fragrance_storefront.html` (original reference prototype)

- **Must Include**:
  - `src/`, `public/`
  - `package.json`, `bun.lock`
  - `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`
  - `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `.env.example`
  - `README.md`, `SETUP.md`

### Create a Clean Shareable Zip (Linux / macOS)

```bash
zip -r twel-ve-storefront.zip . \
  -x "node_modules/*" ".next/*" ".git/*" ".env.local" "tsconfig.tsbuildinfo"
```

---

## 2. Setting Up After Receiving the Files (Recipient Guide)

### Option A: Setup with Bun (Recommended — Fastest, Exact Lockfile)

**Requirements**: **Node.js `>= 20.0.0`** and **Bun `>= 1.1`**.

```bash
# 1. (If Bun is not installed)
curl -fsSL https://bun.sh/install | bash

# 2. Configure environment (optional; defaults to 919876543210)
cp .env.example .env.local

# 3. Install dependencies from bun.lock
bun install

# 4. Run development server
bun run dev
```

Open **http://localhost:3000**.

For a **production build** locally:

```bash
bun run build
bun run start
```

---

### Option B: Setup with Node.js & npm (No Bun Needed)

**Requirements**: **Node.js `>= 20.0.0`** (comes with `npm`).

```bash
# 1. Configure environment (optional)
cp .env.example .env.local

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

For a **production build** locally:

```bash
npm run build
npm run start
```

---

### Option C: Run with Docker (Zero Node/Bun Installation Needed)

**Requirements**: **Docker** (Docker Desktop or Docker Engine).

```bash
# Build & run
docker build -t twel-ve-storefront .
docker run -d -p 3000:3000 -e WHATSAPP_PHONE=919876543210 --name twel-ve twel-ve-storefront
```

Or with Docker Compose:

```bash
docker compose up --build -d
```

Check health endpoint: **http://localhost:3000/api/health** (`{"status":"ok"}`).

---

## 3. Verification Commands

Run after setup to confirm everything works on the new machine:

```bash
bun run typecheck   # or: npm run typecheck
bun run lint        # or: npm run lint
bun run test        # or: npm run test
```

---

## 4. Common Troubleshooting

| Issue | Fix |
|---|---|
| `Port 3000 is already in use` | Run `bun run dev -- --port 3001` (or `npm run dev -- --port 3001`) |
| `next/font` error during `next build` | `next build` downloads `Bodoni Moda`, `Cormorant Garamond`, and `Inter` from `fonts.googleapis.com`; ensure internet access during build |
| Vitest fails on Node `< 22` | Ensure `jsdom` remains on `26.x` (already pinned in `package.json` for Node 20+) |
| WhatsApp button opens wrong number | Set `WHATSAPP_PHONE` in `.env.local` (format: country code + digits, e.g. `919876543210`) and restart the server |
