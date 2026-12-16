"use client";

import type { MouseEvent } from "react";
import { scrollToSectionBelowNav, useStorefront } from "@/context/storefront-context";
import { buildWhatsAppUrl, formatINR } from "@/lib/format";

const FOOTER_LINKS = [
  { id: "top", label: "Liquid Pour" },
  { id: "studio", label: "3D Flacon Studio" },
  { id: "range", label: "12 Extrait Editions" },
  { id: "about", label: "Compounding House" },
] as const;

/**
 * Modern architectural footer anchored in deep slate obsidian with an animated
 * mineral liquid shimmer edge, section navigation, and direct concierge CTA.
 */
export function SiteFooter() {
  const { config, selectedPerfume, studioSize, engraveText } = useStorefront();

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    scrollToSectionBelowNav(targetId);
  };

  const activePrice =
    studioSize === "10" ? selectedPerfume.price10 : selectedPerfume.price50;
  const waHref = buildWhatsAppUrl(
    selectedPerfume,
    studioSize,
    engraveText,
    config.whatsappPhone,
  );

  return (
    <footer className="relative overflow-hidden bg-[#16191c] text-[#f4f5f6]">
      {/* Subtle animated top liquid meniscus edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-px w-full overflow-hidden bg-white/10"
      >
        <div
          className="footer-shimmer-line h-full w-1/2 opacity-80"
          style={{
            background: `linear-gradient(90deg, transparent, ${selectedPerfume.liquidTop}, #ffffff, transparent)`,
          }}
        />
      </div>

      {/* Soft ambient corner glow tinted by active perfume */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-64 w-64 rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: selectedPerfume.liquidTop, opacity: 0.14 }}
      />

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-12 pb-8 sm:px-8 sm:pt-16 lg:px-14">
        <div className="grid grid-cols-1 gap-9 border-b border-white/12 pb-10 md:grid-cols-[1.2fr_0.9fr_1fr] md:gap-10">
          {/* Brand Summary */}
          <div>
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "top")}
              className="inline-block font-display text-2xl font-extrabold tracking-[0.04em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              twel:ve
            </a>
            <p className="mt-3 max-w-[38ch] text-[0.86rem] leading-[1.65] text-white/70">
              Architectural extrait de parfum compounded in numbered small
              batches. Crystal flacons hand filled in 10 ml travel vials and
              50 ml sculptures.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/85 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${selectedPerfume.liquidTop}, ${selectedPerfume.liquidBot})`,
                }}
              />
              <span>
                Active Edition: {selectedPerfume.name} ({studioSize} ml &bull;{" "}
                {formatINR(activePrice)})
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer Navigation">
            <div className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/55">
              Storefront Map
            </div>
            <ul className="m-0 list-none space-y-1.5 p-0">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className="inline-flex min-h-[38px] items-center text-[0.86rem] text-white/80 transition-colors hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Concierge Card */}
          <div className="rounded-[22px] border border-white/15 bg-white/[0.04] p-5 backdrop-blur-md">
            <div className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/60">
              Direct Concierge
            </div>
            <p className="mt-2 mb-4 text-[0.84rem] leading-[1.55] text-white/75">
              Order your monogrammed {studioSize} ml bottle or request a curated
              discovery set directly with our studio.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-[0.82rem] font-semibold text-[#16191c] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#eaeded] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              WhatsApp Concierge &bull; {formatINR(activePrice)}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-[0.76rem] text-white/60 sm:flex-row sm:items-center">
          <p className="m-0">
            &copy; twel:ve Architectural Parfumerie &bull; Compounded in Small
            Batches &bull; All Prices in INR (&#8377;)
          </p>
          <button
            type="button"
            onClick={() => scrollToSectionBelowNav("top")}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/85 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Back to Top &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
}
