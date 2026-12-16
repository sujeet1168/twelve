"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { POUR_CHAPTERS } from "@/data/perfumes";
import { trackStorefrontEvent } from "@/lib/analytics";
import { lerpHexColor } from "@/lib/format";
import { scrollToSectionBelowNav, useStorefront } from "@/context/storefront-context";

/**
 * Full-viewport scroll-and-hold Canvas 2D liquid pour hero with synchronized
 * DOM clip-path typography, automatic offscreen pausing, and reduced-motion mode.
 */
export function PourHero() {
  const { setNavSubmerged } = useStorefront();

  const trackRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const invLayerRef = useRef<HTMLDivElement | null>(null);

  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const holdingRef = useRef(false);
  const streamAlphaRef = useRef(0);
  const inViewRef = useRef(true);
  const pourCompletedRef = useRef(false);
  const submergedRef = useRef(false);

  const [chapterIdx, setChapterIdx] = useState(0);
  const [displayMl, setDisplayMl] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const chapter = POUR_CHAPTERS[chapterIdx];

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  const handlePourAndExplore = useCallback(() => {
    targetProgressRef.current = 1.04;
    if (!pourCompletedRef.current) {
      pourCompletedRef.current = true;
      trackStorefrontEvent("pour_complete", { source: "hero" });
    }
    window.setTimeout(() => {
      scrollToSectionBelowNav("studio");
    }, reducedMotion ? 60 : 520);
  }, [reducedMotion]);

  const handleShopClick = useCallback(() => {
    scrollToSectionBelowNav("range");
  }, []);

  useEffect(() => {
    const trackEl = trackRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    if (!trackEl || !canvas || !ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateScrollProgress = () => {
      const rect = trackEl.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const scrolled = Math.max(0, -rect.top);
      targetProgressRef.current = Math.min(1.06, (scrolled / scrollable) * 1.06);
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inViewRef.current = entries[0]?.isIntersecting ?? true;
              if (!inViewRef.current && submergedRef.current) {
                submergedRef.current = false;
                setNavSubmerged(false);
              }
            },
            { threshold: 0.01 },
          )
        : null;

    observer?.observe(trackEl);

    resizeCanvas();
    updateScrollProgress();

    const handlePointerUp = () => {
      holdingRef.current = false;
      setIsHolding(false);
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    let rafId = 0;
    let lastFrameTime = performance.now();
    let prevChapter = -1;
    let prevMl = -1;

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!inViewRef.current) return;

      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      const elapsed = now / 1000;

      if (holdingRef.current) {
        targetProgressRef.current = Math.min(1.06, targetProgressRef.current + dt * 0.34);
      }

      const prevProgress = progressRef.current;
      const lerpRate = reducedMotion ? 1 : 0.08;
      progressRef.current += (targetProgressRef.current - progressRef.current) * lerpRate;
      const deltaFill = Math.abs(progressRef.current - prevProgress);

      const isPouringNow = holdingRef.current || deltaFill > 0.0008;
      streamAlphaRef.current +=
        ((isPouringNow && progressRef.current < 1.02 && !reducedMotion ? 1 : 0) -
          streamAlphaRef.current) *
        Math.min(1, dt * 9);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const clamped = Math.max(0, Math.min(1, progressRef.current));
      const nextMl = Math.round(clamped * 50);
      const nextChapter = clamped < 0.34 ? 0 : clamped < 0.68 ? 1 : 2;

      if (clamped >= 0.96 && !pourCompletedRef.current) {
        pourCompletedRef.current = true;
        trackStorefrontEvent("pour_complete", { source: "hero" });
      }

      if (nextChapter !== prevChapter) {
        prevChapter = nextChapter;
        setChapterIdx(nextChapter);
      }
      if (nextMl !== prevMl) {
        prevMl = nextMl;
        setDisplayMl(nextMl);
      }

      const ch = POUR_CHAPTERS[nextChapter];
      let blendTop = ch.topColor;
      let blendBot = ch.botColor;
      let blendMeniscus = ch.meniscus;

      if (clamped < 0.5) {
        const t = clamped * 2;
        blendTop = lerpHexColor(POUR_CHAPTERS[0].topColor, POUR_CHAPTERS[1].topColor, t);
        blendBot = lerpHexColor(POUR_CHAPTERS[0].botColor, POUR_CHAPTERS[1].botColor, t);
        blendMeniscus = lerpHexColor(POUR_CHAPTERS[0].meniscus, POUR_CHAPTERS[1].meniscus, t);
      } else {
        const t = (clamped - 0.5) * 2;
        blendTop = lerpHexColor(POUR_CHAPTERS[1].topColor, POUR_CHAPTERS[2].topColor, t);
        blendBot = lerpHexColor(POUR_CHAPTERS[1].botColor, POUR_CHAPTERS[2].botColor, t);
        blendMeniscus = lerpHexColor(POUR_CHAPTERS[1].meniscus, POUR_CHAPTERS[2].meniscus, t);
      }

      ctx.clearRect(0, 0, w, h);

      const baseSurfaceY = h * (1 - progressRef.current);
      const waveMotion = reducedMotion ? 0 : 1;
      const amp = (11 + Math.sin(elapsed * 2.1) * 3.5 + streamAlphaRef.current * 7) * waveMotion;

      if (streamAlphaRef.current > 0.02 && baseSurfaceY > 8) {
        const streamX = w * 0.5 + Math.sin(elapsed * 4.5) * 2.2;
        const streamW = 7 + streamAlphaRef.current * 6;

        ctx.save();
        ctx.globalAlpha = streamAlphaRef.current * 0.9;
        const streamGrad = ctx.createLinearGradient(streamX, 0, streamX, baseSurfaceY);
        streamGrad.addColorStop(0, blendMeniscus);
        streamGrad.addColorStop(0.5, blendTop);
        streamGrad.addColorStop(1, blendBot);

        ctx.fillStyle = streamGrad;
        ctx.beginPath();
        ctx.moveTo(streamX - streamW * 0.72, 0);
        ctx.lineTo(streamX + streamW * 0.72, 0);
        ctx.lineTo(streamX + streamW * 0.34, baseSurfaceY + 8);
        ctx.lineTo(streamX - streamW * 0.34, baseSurfaceY + 8);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
        ctx.fillRect(streamX - 1.3, 0, 2.6, baseSurfaceY);

        for (let r = 0; r < 3; r++) {
          const ripplePhase = (elapsed * 1.9 + r * 0.33) % 1;
          const rx = 16 + ripplePhase * 92;
          const ry = 3.5 + ripplePhase * 14;
          ctx.strokeStyle = blendMeniscus;
          ctx.globalAlpha = streamAlphaRef.current * (1 - ripplePhase) * 0.7;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(streamX, baseSurfaceY, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (progressRef.current > 0.002) {
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, baseSurfaceY - 7 * waveMotion);
        for (let x = 0; x <= w; x += 14) {
          const y =
            baseSurfaceY -
            7 * waveMotion +
            Math.cos(x * 0.0065 - elapsed * 1.8) * (amp * 0.85);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = blendBot;
        ctx.globalAlpha = 0.45;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, baseSurfaceY);
        for (let x = 0; x <= w; x += 10) {
          const y =
            baseSurfaceY +
            Math.sin(x * 0.0085 + elapsed * 2.5) * amp +
            Math.cos(x * 0.017 - elapsed * 1.9) * (amp * 0.35);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseSurfaceY - 20, 0, h);
        grad.addColorStop(0, blendTop);
        grad.addColorStop(1, blendBot);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const y =
            baseSurfaceY +
            Math.sin(x * 0.0085 + elapsed * 2.5) * amp +
            Math.cos(x * 0.017 - elapsed * 1.9) * (amp * 0.35);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = blendMeniscus;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }

      if (invLayerRef.current) {
        const clipPoints: string[] = [];
        for (let i = 0; i <= 24; i++) {
          const pct = (i / 24) * 100;
          const x = (i / 24) * w;
          const y =
            baseSurfaceY +
            Math.sin(x * 0.0085 + elapsed * 2.5) * amp +
            Math.cos(x * 0.017 - elapsed * 1.9) * (amp * 0.35);
          const yPct = Math.max(0, Math.min(100, (y / h) * 100));
          clipPoints.push(`${pct.toFixed(1)}% ${yPct.toFixed(1)}%`);
        }
        clipPoints.push("100% 100%", "0% 100%");
        invLayerRef.current.style.clipPath = `polygon(${clipPoints.join(", ")})`;
      }

      const nextSubmerged = baseSurfaceY < 72;
      if (nextSubmerged !== submergedRef.current) {
        submergedRef.current = nextSubmerged;
        setNavSubmerged(nextSubmerged);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [reducedMotion, setNavSubmerged]);

  const statusText = `${isHolding ? "Pouring Fragrance" : "Scroll or Hold to Pour"} • ${displayMl} ml / 50 ml`;

  return (
    <section
      id="top"
      ref={trackRef}
      className="relative h-[220vh] w-full sm:h-[250vh]"
      aria-label="Liquid pour introduction"
    >
      <div
        ref={stickyRef}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("a, button")) return;
          holdingRef.current = true;
          setIsHolding(true);
        }}
        className="sticky top-0 flex h-[100dvh] w-full cursor-pointer select-none flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-14 sm:px-8 sm:pb-16"
        style={{ touchAction: "pan-y" }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        />

        {/* Base Dark Ink Layer */}
        <div className="pointer-events-none absolute inset-0 z-[2] flex flex-col items-center justify-center px-5 pt-20 pb-20 text-center text-ink sm:px-8">
          <div className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] opacity-75 sm:text-xs">
            {chapter.kicker}
          </div>
          <h1 className="my-2 origin-center scale-y-[1.14] font-display text-[clamp(3.1rem,15vw,12.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em]">
            {chapter.word}
          </h1>
          <p className="mx-auto mb-3.5 max-w-[460px] text-sm leading-relaxed opacity-85 sm:text-[0.95rem]">
            {chapter.caption}
          </p>
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] opacity-70 sm:text-xs">
            {statusText}
          </div>
        </div>

        {/* Inverted White Layer Clipped to Wave Surface */}
        <div
          ref={invLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] flex flex-col items-center justify-center px-5 pt-20 pb-20 text-center text-[#f4f5f6] sm:px-8"
          style={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }}
        >
          <div className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] opacity-85 sm:text-xs">
            {chapter.kicker}
          </div>
          <div className="my-2 origin-center scale-y-[1.14] font-display text-[clamp(3.1rem,15vw,12.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em]">
            {chapter.word}
          </div>
          <p className="mx-auto mb-3.5 max-w-[460px] text-sm leading-relaxed opacity-90 sm:text-[0.95rem]">
            {chapter.caption}
          </p>
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] opacity-80 sm:text-xs">
            {statusText}
          </div>
        </div>

        <div className="relative z-[5] mt-auto flex flex-wrap items-center justify-center gap-3 pb-[env(safe-area-inset-bottom)]">
          <button
            id="btn-pour-now"
            type="button"
            onClick={handlePourAndExplore}
            className="min-h-[44px] cursor-pointer rounded-full border border-ink bg-ink px-6 py-3 text-[0.84rem] font-semibold tracking-[0.04em] text-[#f4f5f6] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Pour &amp; Explore 3D
          </button>
          <a
            href="#range"
            onClick={(e) => {
              e.preventDefault();
              handleShopClick();
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[rgba(22,25,28,0.22)] bg-[rgba(244,245,246,0.88)] px-6 py-3 text-[0.84rem] font-semibold tracking-[0.04em] text-ink backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Shop Perfumes
          </a>
        </div>
      </div>
    </section>
  );
}
