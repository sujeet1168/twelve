"use client";

import { useEffect, useState } from "react";

type LoaderPhase = "active" | "fading" | "done";

interface PerfumeLoaderProps {
  /** Override hold duration (ms) for fast deterministic testing. */
  minDurationMs?: number;
}

/**
 * Architectural twel:ve perfume flacon splash loader shown briefly on initial
 * page load while typography and client bundles initialize, then smoothly removed.
 */
export function PerfumeLoader({ minDurationMs = 620 }: PerfumeLoaderProps) {
  const [phase, setPhase] = useState<LoaderPhase>("active");

  useEffect(() => {
    let cancelled = false;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const effectiveMinMs = prefersReducedMotion ? 80 : minDurationMs;
    const fadeDurationMs = prefersReducedMotion ? 100 : 320;
    const startTime = performance.now();

    let fadeTimer = 0;
    let doneTimer = 0;

    const finishLoading = () => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, effectiveMinMs - elapsed);

      fadeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase("fading");
        doneTimer = window.setTimeout(() => {
          if (!cancelled) {
            setPhase("done");
          }
        }, fadeDurationMs);
      }, remaining);
    };

    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    void Promise.race([
      fontsReady,
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, effectiveMinMs);
      }),
    ]).then(finishLoading);

    return () => {
      cancelled = true;
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [minDurationMs]);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      data-testid="perfume-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading twel:ve fragrance storefront"
      className={[
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas px-6 text-ink transition-opacity duration-300",
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100",
      ].join(" ")}
    >
      <div className="flex flex-col items-center gap-5 text-center">
        {/* Filling Crystal Perfume Flacon Mark */}
        <svg
          width="88"
          height="120"
          viewBox="0 0 96 132"
          fill="none"
          aria-hidden="true"
          className="drop-shadow-[0_12px_24px_rgba(22,25,28,0.08)]"
        >
          <defs>
            <clipPath id="loader-cavity-clip">
              <rect x="16" y="45" width="64" height="64" rx="4" />
            </clipPath>
            <linearGradient id="loader-liquid-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e508a" />
              <stop offset="100%" stopColor="#081b36" />
            </linearGradient>
          </defs>

          {/* Cuboid Cap & Collar */}
          <rect x="14" y="10" width="68" height="22" rx="3" fill="#16191c" />
          <rect x="39" y="32" width="18" height="6" rx="1" fill="#bfc6ce" />

          {/* Crystal Shell */}
          <rect
            x="10"
            y="38"
            width="76"
            height="86"
            rx="7"
            fill="rgba(255,255,255,0.68)"
            stroke="rgba(22,25,28,0.28)"
            strokeWidth="1.5"
          />

          {/* Rising Mineral Liquid */}
          <g clipPath="url(#loader-cavity-clip)">
            <g className="loader-liquid-fill">
              <rect
                x="16"
                y="45"
                width="64"
                height="66"
                fill="url(#loader-liquid-grad)"
              />
              <line
                x1="16"
                y1="45"
                x2="80"
                y2="45"
                stroke="#5897de"
                strokeWidth="2.5"
              />
            </g>
          </g>

          {/* Dip Tube */}
          <line
            x1="48"
            y1="38"
            x2="56"
            y2="108"
            stroke="rgba(22,25,28,0.22)"
            strokeWidth="1.8"
          />

          {/* Heavy Crystal Base */}
          <line
            x1="15"
            y1="109"
            x2="81"
            y2="109"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="space-y-1.5">
          <div className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            twel:ve
          </div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
            Compounding Architectural Extrait
          </p>
        </div>

        <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[var(--border-hairline)]">
          <div className="loader-bar-fill h-full w-full bg-ink" />
        </div>
      </div>
    </div>
  );
}
