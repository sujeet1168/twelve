"use client";

import { useMemo } from "react";
import { PERFUMES, PERFUME_FAMILIES } from "@/data/perfumes";
import { trackStorefrontEvent } from "@/lib/analytics";
import { buildWhatsAppUrl, formatINR } from "@/lib/format";
import { useStorefront, type CatalogFilter } from "@/context/storefront-context";
import { FlaconSvgPreview } from "@/components/studio/flacon-svg-fallback";

const FILTER_OPTIONS: readonly { value: CatalogFilter; label: string }[] = [
  { value: "all", label: "All Editions" },
  ...PERFUME_FAMILIES.map((family) => ({ value: family, label: family })),
];

/**
 * Filterable 12-perfume extrait collection with responsive multi-column cards,
 * per-card INR volume toggles, studio inspection triggers, and WhatsApp links.
 */
export function PerfumeCatalog() {
  const { config, filter, cardSizes, setFilter, setCardSize, selectPerfume } =
    useStorefront();

  const visiblePerfumes = useMemo(
    () =>
      filter === "all"
        ? PERFUMES
        : PERFUMES.filter((perfume) => perfume.family === filter),
    [filter],
  );

  return (
    <section
      id="range"
      className="mx-auto w-full max-w-[1440px] scroll-mt-28 px-4 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-28 lg:px-14"
    >
      <div>
        <div className="mb-1.5 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
          Extrait de Parfum Collection
        </div>
        <h2 className="m-0 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] text-ink">
          Perfumes
        </h2>
      </div>

      <div
        className="mt-5 mb-7 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter perfumes by family"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(option.value)}
              className={[
                "min-h-[40px] cursor-pointer rounded-full border px-4 py-2 text-[0.78rem] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                isActive
                  ? "border-ink bg-ink text-[#f4f5f6]"
                  : "border-[var(--border-hairline)] bg-white/70 text-ink hover:bg-white",
              ].join(" ")}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div
        id="products-grid"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6"
      >
        {visiblePerfumes.map((perfume) => {
          const activeSize = cardSizes[perfume.id] ?? "50";
          const activePrice =
            activeSize === "10" ? perfume.price10 : perfume.price50;
          const waHref = buildWhatsAppUrl(
            perfume,
            activeSize,
            "twel:ve",
            config.whatsappPhone,
          );

          return (
            <article
              key={perfume.id}
              className="flex flex-col justify-between gap-3.5 rounded-[22px] border border-[var(--border-hairline)] bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(22,25,28,0.08)] sm:rounded-[24px] sm:p-5"
            >
              <button
                type="button"
                onClick={() =>
                  selectPerfume(perfume.id, {
                    scrollToStudio: true,
                    source: "catalog",
                  })
                }
                title={`Inspect twel:ve · ${perfume.name} in 3D`}
                className="relative flex w-full cursor-pointer flex-col items-center justify-center rounded-[16px] bg-[linear-gradient(180deg,#f9fafa_0%,#e1e6ea_100%)] px-3.5 pt-5 pb-4 text-center transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:rounded-[18px]"
              >
                <span className="absolute top-3 left-3.5 text-[0.66rem] font-bold tracking-[0.14em] text-ink-muted">
                  TWEL:VE &bull; {perfume.no}
                </span>

                <FlaconSvgPreview
                  perfume={perfume}
                  size={activeSize}
                  compact
                />

                <span className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                  View in 3D
                </span>
              </button>

              <div>
                <div className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  twel:ve &bull; {perfume.family}
                </div>
                <h3 className="m-0 mb-1.5 font-display text-[1.35rem] font-bold text-ink">
                  twel:ve &middot; {perfume.name}
                </h3>
                <p className="m-0 text-[0.78rem] text-ink-muted">
                  {perfume.notes.top} &bull; {perfume.notes.heart} &bull;{" "}
                  {perfume.notes.base}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={activeSize === "10"}
                  onClick={() => setCardSize(perfume.id, "10")}
                  className={[
                    "min-h-[40px] cursor-pointer rounded-[10px] border px-1.5 py-2 text-[0.74rem] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                    activeSize === "10"
                      ? "border-ink bg-ink text-[#f4f5f6]"
                      : "border-[var(--border-hairline)] bg-white text-ink hover:border-ink/40",
                  ].join(" ")}
                >
                  10 ml &middot; {formatINR(perfume.price10)}
                </button>
                <button
                  type="button"
                  aria-pressed={activeSize === "50"}
                  onClick={() => setCardSize(perfume.id, "50")}
                  className={[
                    "min-h-[40px] cursor-pointer rounded-[10px] border px-1.5 py-2 text-[0.74rem] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                    activeSize === "50"
                      ? "border-ink bg-ink text-[#f4f5f6]"
                      : "border-[var(--border-hairline)] bg-white text-ink hover:border-ink/40",
                  ].join(" ")}
                >
                  50 ml &middot; {formatINR(perfume.price50)}
                </button>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackStorefrontEvent("whatsapp_order_click", {
                    perfumeId: perfume.id,
                    perfumeName: perfume.name,
                    volume: activeSize,
                    hasCustomMonogram: false,
                    source: "catalog",
                  })
                }
                className="flex min-h-[44px] items-center justify-center rounded-[12px] bg-ink px-3.5 py-3 text-[0.8rem] font-semibold text-[#f4f5f6] no-underline transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>Order on WhatsApp &mdash; {formatINR(activePrice)}</span>
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
