# Verify: stack & architecture · spec 0001 · updated 2026-12-11
_Steps derived from spec 0001 and the Stack & architecture Done when criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual
- [ ] Start the app (`bun run dev` or `bun run start`) and open `/` on desktop and mobile viewports → `twel:ve` scaffold renders cleanly with self hosted fonts (`Bodoni Moda`, `Inter`) and zero console or page errors
- [ ] Start the server with `WHATSAPP_PHONE=+919900112233` → rendered scaffold displays `WhatsApp Routing: +919900112233` without rebuilding

## Commands
- [ ] `bun run typecheck` → exits 0 with zero TypeScript errors
- [ ] `bun run lint` → exits 0 with zero ESLint errors
- [ ] `bun run test` → Vitest (`jsdom`) passes `src/lib/config.test.ts` and `src/context/storefront-context.test.tsx`
- [ ] `bun run build` → Next.js production build completes with static `/` route and zero errors

## Acceptance-criteria coverage
- Done when (stack recorded and empty scaffold boots locally and passes production build): covered by all UI / manual and Commands checks above.
