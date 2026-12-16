"use client";

import { scrollToSectionBelowNav, useStorefront } from "@/context/storefront-context";

const ATELIER_PILLARS = [
  {
    metric: "32%",
    title: "Extrait Oil Load",
    detail:
      "Formulated at architectural extrait strength so every accord holds cleanly on skin from mist to drydown.",
  },
  {
    metric: "90 Days",
    title: "Cold Maceration",
    detail:
      "Each small batch rests in dark stainless vats prior to hand filtration into heavy-base crystal.",
  },
  {
    metric: "12 / House",
    title: "Numbered Editions",
    detail:
      "A tightly edited wardrobe of twelve compositions with custom glass monogramming and refillable atomizers.",
  },
] as const;

/**
 * Editorial About Us section styled with a translucent frosted-glass chamber
 * backed by animated dual-layer mineral liquid waves synced to the active scent.
 */
export function AboutAtelier() {
  const { selectedPerfume } = useStorefront();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1440px] scroll-mt-28 px-4 pt-6 pb-20 sm:px-8 sm:pb-24 lg:px-14"
    >
      <div className="relative overflow-hidden rounded-[28px] border border-white/75 bg-white/45 p-6 shadow-[0_24px_64px_rgba(22,25,28,0.08)] backdrop-blur-xl sm:rounded-[34px] sm:p-10 lg:p-14">
        {/* Ambient refractive liquid layers behind glass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="about-caustic-orb absolute -top-24 -right-20 h-72 w-72 rounded-full blur-3xl transition-colors duration-700"
            style={{ backgroundColor: selectedPerfume.liquidTop, opacity: 0.28 }}
          />
          <div
            className="about-caustic-orb absolute -bottom-24 -left-16 h-80 w-80 rounded-full blur-3xl transition-colors duration-700"
            style={{ backgroundColor: selectedPerfume.liquidBot, opacity: 0.24 }}
          />

          <svg
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="about-wave-slow absolute inset-x-[-6%] bottom-0 h-44 w-[112%] opacity-30 sm:h-56"
          >
            <path
              d="M0,180 C240,120 420,230 680,165 C920,105 1060,210 1200,150 L1200,320 L0,320 Z"
              fill={selectedPerfume.liquidBot}
            />
          </svg>
          <svg
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="about-wave-fast absolute inset-x-[-6%] bottom-0 h-36 w-[112%] opacity-25 sm:h-48"
          >
            <path
              d="M0,210 C220,255 460,130 720,195 C950,245 1080,150 1200,190 L1200,320 L0,320 Z"
              fill={selectedPerfume.liquidTop}
            />
          </svg>
        </div>

        {/* Top specular glass edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
        />

        <div className="relative z-[1] grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div>
            <div className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
              About twel:ve &bull; Compounding House
            </div>
            <h2
              id="about-heading"
              className="m-0 font-display text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.06] text-ink"
            >
              Suspended Light in Mineral Glass
            </h2>
            <p className="mt-4 max-w-[56ch] text-[0.95rem] leading-[1.7] text-ink-muted sm:text-[1rem]">
              twel:ve approaches perfumery like architectural glazing: crisp
              mineral geometry outside, living fluid motion within. Every
              edition balances botanical absolutes, aged resins, and clean
              molecular musks without synthetic filler dyes.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSectionBelowNav("studio")}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-ink px-6 py-2.5 text-[0.82rem] font-semibold text-[#f4f5f6] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(22,25,28,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Inspect in 3D Studio
              </button>
              <button
                type="button"
                onClick={() => scrollToSectionBelowNav("range")}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[rgba(22,25,28,0.2)] bg-white/75 px-5 py-2.5 text-[0.82rem] font-semibold text-ink backdrop-blur-md transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Browse 12 Editions
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
            {ATELIER_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[20px] border border-white/70 bg-white/60 p-4 shadow-[0_8px_24px_rgba(22,25,28,0.04)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 sm:p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="m-0 font-display text-lg font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <span className="font-serif-accent text-base font-bold tracking-[0.06em] text-ink-muted">
                    {pillar.metric}
                  </span>
                </div>
                <p className="mt-1.5 mb-0 text-[0.82rem] leading-[1.55] text-ink-muted">
                  {pillar.detail}
                </p>
              </div>
            ))}

            <div className="flex items-center justify-between gap-3 rounded-[18px] border border-[rgba(22,25,28,0.12)] bg-white/75 px-4 py-3 text-[0.78rem] text-ink backdrop-blur-md sm:col-span-3 lg:col-span-1">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                  style={{
                    background: `linear-gradient(135deg, ${selectedPerfume.liquidTop}, ${selectedPerfume.liquidBot})`,
                  }}
                />
                <span>
                  Chamber tint synced to{" "}
                  <strong>twel:ve &middot; {selectedPerfume.name}</strong>
                </span>
              </div>
              <span className="shrink-0 font-semibold text-ink-muted">
                {selectedPerfume.family}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
