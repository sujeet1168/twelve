# Design Direction: twel:ve Architectural Parfumerie

**Source**: Extracted and modernized from `twel_ve_interactive_3d_fragrance_storefront.html`.
**Token home**: `src/app/globals.css` (`:root` CSS custom properties and Tailwind v4 `@theme inline`).

## Character
Monochrome mineral luxury inspired by poured concrete, cold Atlantic slate, and sculpted architectural crystal. High contrast Bodoni Moda editorial display type paired with crisp Inter technical labels and Cormorant Garamond bottle engraving.

## Build Mandate
- Preserve the architectural `#eaeded` canvas, `#f4f5f6` surface cards, `#16191c` primary ink, and hairline `rgba(22, 25, 28, 0.12)` borders.
- Keep the storefront fluid and overflow free from 320 px phones through tablets to 1440 px+ wide desktops with 44 px minimum interactive touch targets.
- Pause offscreen canvas and WebGL animation loops automatically, and provide clean static/stepped alternatives when `prefers-reduced-motion: reduce` is active.
