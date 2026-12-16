"use client";

import { useCallback, useRef } from "react";
import { PERFUMES, type OlfactoryStage } from "@/data/perfumes";
import { trackStorefrontEvent } from "@/lib/analytics";
import { playAtomizerHiss } from "@/lib/audio";
import {
  buildWhatsAppUrl,
  formatINR,
  MAX_MONOGRAM_LENGTH,
  normalizeMonogram,
} from "@/lib/format";
import { useStorefront } from "@/context/storefront-context";
import { FlaconCanvasLoader } from "./flacon-canvas-loader";

const OLFACTORY_STAGES: readonly { key: OlfactoryStage; label: string }[] = [
  { key: "top", label: "Top" },
  { key: "heart", label: "Heart" },
  { key: "base", label: "Base" },
];

/**
 * Interactive 3D Flacon Atelier combining the 12-scent selector strip, lazy
 * WebGL crystal bottle stage, olfactory pyramid misting, live monogramming,
 * INR volume toggle, and direct WhatsApp ordering.
 */
export function FlaconStudio() {
  const {
    config,
    selectedId,
    selectedPerfume,
    studioSize,
    activeNoteStage,
    engraveText,
    zoomed,
    uncapped,
    sprayTick,
    sprayBadge,
    refillTick,
    selectPerfume,
    setStudioSize,
    setEngraveText,
    toggleZoom,
    toggleUncap,
    triggerSpray,
  } = useStorefront();

  const monogramTrackedRef = useRef(false);

  const handleSpray = useCallback(
    (stage?: OlfactoryStage) => {
      playAtomizerHiss();
      triggerSpray(stage);
    },
    [triggerSpray],
  );

  const activePrice =
    studioSize === "10" ? selectedPerfume.price10 : selectedPerfume.price50;
  const waHref = buildWhatsAppUrl(
    selectedPerfume,
    studioSize,
    engraveText,
    config.whatsappPhone,
  );

  const handleMonogramChange = (nextValue: string) => {
    setEngraveText(nextValue);
    if (!monogramTrackedRef.current && nextValue.trim().length > 0) {
      monogramTrackedRef.current = true;
      trackStorefrontEvent("monogram_edit", {
        perfumeId: selectedPerfume.id,
        perfumeName: selectedPerfume.name,
        hasCustomMonogram: normalizeMonogram(nextValue) !== "twel:ve",
        source: "studio",
      });
    }
  };

  return (
    <section
      id="studio"
      className="mx-auto w-full max-w-[1440px] scroll-mt-28 px-4 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-24 lg:px-14"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-1.5 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
            Interactive 3D Atelier
          </div>
          <h2 className="m-0 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] text-ink">
            Sculpted Crystal Flacon
          </h2>
        </div>
        <p className="m-0 text-[0.82rem] text-ink-muted">
          Drag bottle to tilt • Double-click or tap Spray Mist
        </p>
      </div>

      {/* 12 Perfume Swatch Selector Strip */}
      <div
        id="swatch-strip"
        className="swatch-strip-scroll mb-5 flex items-center gap-2.5 overflow-x-auto px-0.5 pt-1.5 pb-4"
        role="tablist"
        aria-label="Select twel:ve perfume"
      >
        {PERFUMES.map((perfume) => {
          const isActive = perfume.id === selectedId;
          return (
            <button
              key={perfume.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => selectPerfume(perfume.id, { source: "studio" })}
              className={[
                "inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[0.8rem] whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                isActive
                  ? "border-ink bg-ink font-semibold text-[#f4f5f6]"
                  : "border-[var(--border-hairline)] bg-white/70 font-medium text-ink hover:bg-white",
              ].join(" ")}
            >
              <span
                className="h-[11px] w-[11px] shrink-0 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${perfume.liquidTop}, ${perfume.liquidBot})`,
                }}
                aria-hidden="true"
              />
              <span>twel:ve · {perfume.name}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(310px,0.78fr)] lg:gap-7">
        {/* Left: Wide 3D Crystal Flacon Showcase */}
        <div className="relative flex min-h-[450px] min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border-hairline)] bg-[radial-gradient(circle_at_50%_42%,#f8f9fa_0%,#dfe4e8_100%)] p-4 sm:min-h-[530px] sm:rounded-[28px] sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] flex select-none items-center justify-center px-5 text-center font-display text-[clamp(2.4rem,7vw,6.2rem)] font-extrabold tracking-[-0.03em] text-[rgba(22,25,28,0.08)]"
          >
            TWEL:VE · {selectedPerfume.name.toUpperCase()}
          </div>

          {sprayBadge && (
            <div
              aria-live="polite"
              className="pointer-events-none absolute top-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-[var(--border-hairline)] bg-white/90 px-3.5 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm"
            >
              {sprayBadge}
            </div>
          )}

          <FlaconCanvasLoader
            perfume={selectedPerfume}
            studioSize={studioSize}
            engraveText={engraveText}
            uncapped={uncapped}
            zoomed={zoomed}
            activeNoteStage={activeNoteStage}
            sprayTick={sprayTick}
            refillTick={refillTick}
            onSpray={() => handleSpray()}
          />

          <div className="relative z-[3] flex flex-wrap items-center justify-center gap-2.5 pt-3">
            <button
              id="btn-uncap"
              type="button"
              onClick={toggleUncap}
              className="min-h-[40px] cursor-pointer rounded-full border border-[rgba(22,25,28,0.16)] bg-white/85 px-4 py-2 text-[0.78rem] font-semibold text-ink backdrop-blur-sm transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-[#f4f5f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {uncapped ? "Recap Flacon" : "Uncap Flacon"}
            </button>
            <button
              id="btn-spray"
              type="button"
              onClick={() => handleSpray()}
              className="min-h-[40px] cursor-pointer rounded-full border border-[rgba(22,25,28,0.16)] bg-white/85 px-4 py-2 text-[0.78rem] font-semibold text-ink backdrop-blur-sm transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-[#f4f5f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Spray Mist
            </button>
            <button
              id="btn-zoom"
              type="button"
              onClick={toggleZoom}
              className="min-h-[40px] cursor-pointer rounded-full border border-[rgba(22,25,28,0.16)] bg-white/85 px-4 py-2 text-[0.78rem] font-semibold text-ink backdrop-blur-sm transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-[#f4f5f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {zoomed ? "1.0× Full View" : "1.4× Glass Zoom"}
            </button>
          </div>
        </div>

        {/* Right: Fragrance Specification & WhatsApp Order Panel */}
        <aside className="flex min-w-0 flex-col justify-between gap-5 rounded-[24px] border border-[var(--border-hairline)] bg-surface p-5 sm:rounded-[28px] sm:p-7">
          <div>
            <div className="mb-2 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              <span>TWEL:VE • {selectedPerfume.no}</span>
              <span>{selectedPerfume.family}</span>
            </div>
            <h3 className="m-0 mb-2.5 font-display text-[1.75rem] font-bold text-ink sm:text-[2rem]">
              twel:ve · {selectedPerfume.name}
            </h3>
            <p className="m-0 text-[0.88rem] leading-relaxed text-ink-muted">
              {selectedPerfume.desc}
            </p>
          </div>

          <div>
            <div className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
              Olfactory Pyramid (Tap to Mist)
            </div>
            <div className="grid grid-cols-3 gap-2">
              {OLFACTORY_STAGES.map(({ key, label }) => {
                const isActive = activeNoteStage === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSpray(key)}
                    className={[
                      "min-h-[56px] cursor-pointer rounded-[14px] border px-2 py-2.5 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                      isActive
                        ? "border-ink bg-ink text-[#f4f5f6]"
                        : "border-[var(--border-hairline)] bg-white text-ink hover:border-ink/40",
                    ].join(" ")}
                  >
                    <span className="mb-0.5 block text-[0.64rem] font-bold uppercase tracking-[0.14em] opacity-65">
                      {label}
                    </span>
                    <span className="block text-[0.76rem] font-semibold">
                      {selectedPerfume.notes[key]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="engrave-input"
              className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-ink-muted"
            >
              Silk-Screened Glass Monogram
            </label>
            <input
              id="engrave-input"
              type="text"
              maxLength={MAX_MONOGRAM_LENGTH}
              value={engraveText}
              onChange={(e) => handleMonogramChange(e.target.value)}
              placeholder="twel:ve"
              className="w-full rounded-[12px] border border-[rgba(22,25,28,0.18)] bg-white px-3.5 py-2.5 text-[0.88rem] font-medium text-ink outline-none transition-colors focus:border-ink focus-visible:ring-2 focus-visible:ring-ink/20"
            />
          </div>

          <div>
            <div className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
              Extrait Volume (INR)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="btn-studio-size-10"
                type="button"
                aria-pressed={studioSize === "10"}
                onClick={() => setStudioSize("10")}
                className={[
                  "min-h-[44px] cursor-pointer rounded-[12px] border px-2.5 py-2.5 text-[0.8rem] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                  studioSize === "10"
                    ? "border-ink bg-ink text-[#f4f5f6]"
                    : "border-[var(--border-hairline)] bg-white text-ink hover:border-ink/40",
                ].join(" ")}
              >
                10 ml — {formatINR(selectedPerfume.price10)}
              </button>
              <button
                id="btn-studio-size-50"
                type="button"
                aria-pressed={studioSize === "50"}
                onClick={() => setStudioSize("50")}
                className={[
                  "min-h-[44px] cursor-pointer rounded-[12px] border px-2.5 py-2.5 text-[0.8rem] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                  studioSize === "50"
                    ? "border-ink bg-ink text-[#f4f5f6]"
                    : "border-[var(--border-hairline)] bg-white text-ink hover:border-ink/40",
                ].join(" ")}
              >
                50 ml — {formatINR(selectedPerfume.price50)}
              </button>
            </div>
          </div>

          <a
            id="btn-studio-wa"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackStorefrontEvent("whatsapp_order_click", {
                perfumeId: selectedPerfume.id,
                perfumeName: selectedPerfume.name,
                volume: studioSize,
                hasCustomMonogram: normalizeMonogram(engraveText) !== "twel:ve",
                source: "studio",
              })
            }
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] bg-ink px-5 py-3.5 text-center text-[0.86rem] font-semibold text-[#f4f5f6] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>Order on WhatsApp — {formatINR(activePrice)}</span>
          </a>
        </aside>
      </div>
    </section>
  );
}
