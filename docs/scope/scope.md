# Scope: twel:ve Interactive Fragrance Storefront

Convert the existing `twel_ve_interactive_3d_fragrance_storefront.html` prototype into a fast, responsive Next.js storefront for desktop, tablet, and mobile shoppers. Keeps all 12 extrait de parfum editions in INR, the interactive pour hero, the 3D crystal flacon studio, and direct WhatsApp ordering, while adding funnel analytics and accessibility polish.

**Build approach:** Journey (deliver one complete user path end to end, with all its states and polish, before opening the next path).
**Workflow:** Alpha (after `/develop`, run `/check verify` on the real app, with no separate test suite by default). The project default level of rigor. `/architect` is the recommended first stop for a feature with a real decision, but skippable when you already know the build. Any feature can carry its own tag (e.g. `· Beta`) to do more or less.

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit: if you already know how to build a feature, use `/develop` and skip `/architect`. You decide when a feature is `done`._

## At a glance

| # | Feature | Phase | Status |
|---|---|---|---|
| 1 | Stack & architecture | Foundation | in-progress |
| 2 | Coding standards & tooling | Foundation | planned |
| 3 | Catalog & event data model | Foundation | in-progress |
| 4 | Design system & responsive shell | Foundation | in-progress |
| 5 | Scroll and hold liquid pour hero | Journey 1 | in-progress |
| 6 | Interactive 3D flacon studio | Journey 1 | in-progress |
| 7 | Perfume collection and family filter | Journey 2 | in-progress |
| 8 | Funnel analytics tracking | Journey 3 | in-progress |
| 9 | Cross device performance and accessibility polish | Journey 3 | in-progress |

## Foundations

### 1. Stack & architecture · in-progress · Beta
Decide the Next.js rendering architecture, styling strategy, canvas rendering approach, font loading, and hosting setup, then scaffold a runnable skeleton app so every journey builds on real structure.
**Done when:** the stack is recorded in a spec, and the empty Next.js app boots locally and passes production build.
- [x] Decide the stack (spec): `/architect stack & architecture`
- [x] Scaffold from the decision: `/develop stack & architecture`
- [ ] Verify it: `/check verify stack & architecture`
- [x] Test it: `/test stack & architecture`
Spec [0001](../specs/0001-stack-architecture/index.md) · code in `./`

### 2. Coding standards & tooling · planned
Capture coding conventions from the scaffolded project into `AGENTS.md`, then install lint, formatting, and type checking enforcement so all later code stays consistent.
**Done when:** root `AGENTS.md` reflects the real project, and lint, formatting, and type checks pass cleanly.
- [ ] Capture conventions and tooling choices: `/audit`

### 3. Catalog & event data model · in-progress
Define typed local data structures for the 12 twel:ve perfumes (INR pricing for 10 ml and 50 ml, olfactory notes, liquid and meniscus colors), the 3 pour chapters, custom glass monogram validation, WhatsApp message formatting, and analytics event payloads.
**Done when:** all 12 scents, pour chapters, WhatsApp link generation, and event payload types are modeled cleanly with zero duplicated product data.
- [x] Build catalog, formatting, and context modules: `src/data/perfumes.ts`, `src/lib/format.ts`, `src/context/storefront-context.tsx`
- [ ] Verify it: `/check verify catalog & event data model`
code in `src/data/perfumes.ts`

### 4. Design system & responsive shell · in-progress
Establish typography, architectural color palette, spacing scale, mobile/tablet/desktop breakpoints, accessible focus states, reduced motion rules, and the floating pill navigation bar (including its submerged dark state) shared by every section.
**Done when:** `design.md` defines tokens and responsive layout rules, and the shared page shell and floating navbar adapt cleanly from small phones to wide desktops.
- [x] Build design direction, tokens, floating navbar, and page loader: `design.md`, `src/app/globals.css`, `src/components/layout/floating-nav.tsx`, `src/components/loader/perfume-loader.tsx`
- [ ] Verify it: `/check verify design system & responsive shell`
code in `src/app/globals.css`

## Journey 1: Pour hero to 3D flacon WhatsApp order

### 5. Scroll and hold liquid pour hero · in-progress
Deliver the full viewport liquid pour opening with 3 fragrance chapters, rising wave physics, inverted white typography clipped to the liquid surface, floating navbar submersion, touch and scroll support, and a reduced motion fallback leading into the 3D studio.
**Done when:** visitors on mobile and desktop can scroll or press and hold to pour through all 3 chapters smoothly, reduced motion users see a crisp non disorienting state, and the hero actions scroll cleanly to the studio or catalog.
- [x] Build liquid pour hero island: `src/components/hero/pour-hero.tsx`
- [ ] Verify it: `/check verify scroll and hold liquid pour hero`
code in `src/components/hero/pour-hero.tsx`

### 6. Interactive 3D flacon studio · in-progress
Deliver the centerpiece crystal flacon workbench: 12 scent swatch chips, pointer and touch drag tilt with liquid slosh physics, cap toggle, mist spray burst with atomizer sound, 1.4x glass zoom, clickable olfactory pyramid notes, live glass monogram input, 10 ml / 50 ml INR toggle, and prefilled WhatsApp ordering.
**Done when:** shoppers can inspect every scent in 3D across touch and mouse devices without fighting vertical page scroll, customize a monogram, switch sizes, and launch a prefilled WhatsApp order with accurate INR pricing.
- [x] Build Canvas 2D 3D flacon studio: `src/components/studio/flacon-studio.tsx`, `src/components/studio/flacon-scene.tsx`, `src/components/studio/flacon-renderer.ts`
- [ ] Verify it: `/check verify interactive 3D flacon studio`
code in `src/components/studio/flacon-studio.tsx`

## Journey 2: Browse and compare perfumes

### 7. Perfume collection and family filter · in-progress
Build the responsive perfume collection grid with fragrance family filter chips, flacon preview cards, individual 10 ml / 50 ml INR toggles, direct WhatsApp order links, and one tap inspection that loads any scent into the 3D studio above.
**Done when:** shoppers can filter all 12 scents by fragrance family, toggle bottle sizes on any card, tap to inspect a scent in the 3D studio, and open a prefilled WhatsApp order from any card on mobile or desktop.
- [x] Build it: `/develop perfume collection and family filter`
- [ ] Verify it: `/check verify perfume collection and family filter`
code in `src/components/catalog/perfume-catalog.tsx`

## Journey 3: Funnel analytics and cross device polish

### 8. Funnel analytics tracking · in-progress
Choose and wire privacy safe analytics tracking for key storefront interactions: pour hero completion, scent swatch selection, 3D mist sprays, monogram customization, catalog filtering, and WhatsApp order clicks.
**Done when:** key user interactions emit structured events without blocking rendering or degrading Core Web Vitals, and privacy considerations are documented.
- [x] Build `/api/events` endpoint and client tracker: `src/lib/analytics.ts`, `src/app/api/events/route.ts`
- [ ] Verify it: `/check verify funnel analytics tracking`
code in `src/app/api/events/route.ts`

### 9. Cross device performance and accessibility polish · in-progress
Optimize Core Web Vitals and polish every screen size: pause offscreen canvas animation loops, verify keyboard navigation and screen reader labels across controls, add baseline social preview metadata and footer, and confirm fluid responsive layout from 320 px to large desktop displays.
**Done when:** canvas rendering pauses when scrolled out of view, keyboard and reduced motion checks pass across all sections, and responsive layout and Core Web Vitals targets are verified on mobile and desktop viewports.
- [x] Build it: `/develop cross device performance and accessibility polish`
- [ ] Verify it: `/check verify cross device performance and accessibility polish`
code in `src/app/layout.tsx`

## Deferred
Out of scope for this first Next.js conversion pass, kept here so the plan stays honest.
- **Individual scent detail pages**: dedicated shareable URLs per perfume · needs a decision
- **Shopping cart and online checkout**: multi item bag and online payment flow · needs a decision · GA
- **Admin catalog dashboard**: interface to edit scents, prices, and stock without deploys · needs a decision
- **Full SEO sitemap and structured data**: automated sitemap and product schema markup · needs a decision

## Legend

**The decision box.** Every feature carries one starting box; when a feature needs a design decision, its label ends with `(spec)` (such as `Design it (spec)` or `Decide the stack (spec)`), so skills can locate it reliably. Every other box is an execution box.

**Feature lifecycle:** the scope updates as a feature moves; each row shows what appears and who sets it:

| State | Set by | The feature shows |
|---|---|---|
| `planned` · needs a decision | `/scope` | one box: `Design it (spec): /architect <feature>` |
| `in-progress` (designed) | `/architect` at spec capture | `Design it` ticked; spec linked; `Build it: /develop <feature>` + 2 to 5 milestones; the tier closing boxes (`Verify it` Alpha+, `Test it` Beta+, `Review it` + `Document it` GA) |
| `in-progress` (building) | `/develop` | milestone sub boxes tick one by one; code pointer filled |
| `in-progress` (verified) | `/check verify` | `Build it` + milestones ticked; `Verify it` ticked |
| `done` | you, when you decide it is | run boxes ticked, skipped ones marked skipped; the tier last stage (`Prototype` after `/develop`; `Alpha` after `/check verify`; `Beta`/`GA` after `/test`) is the suggested point to call it done; `/sync` reconciles |

- **Next step** is always the first unticked box (a command or a tracked milestone).
- **needs a decision** means run `/architect` first; otherwise go straight to `/develop` (or `/audit` for standards and tooling). The tag drops once the spec is captured.
- **Atomic build tasks live in the spec**, not here: the scope carries only the milestone rollup.
- **Status** moves from `planned` to `in-progress` to `done`, plus `existing` (before this workflow) and `dropped` (removed from scope, kept for history).
- **Workflow tier tag** beside a heading (e.g. `· Beta`) sets that feature's rigor above or below the project default; no tag inherits the default.
- **Workflow** (header line) is the project default, what runs after `/develop`: **Prototype** runs nothing extra; **Alpha** runs `/check verify`; **Beta** runs `/check verify` then `/test`; **GA** adds `/check review` then `/document`.
- **Pointer line** (`spec <n> · code in <path>`): the spec link added by `/architect`, the code path by `/develop`.
