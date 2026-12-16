"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { OlfactoryStage, Perfume } from "@/data/perfumes";
import type { BottleVolume } from "@/lib/format";
import { FlaconSvgPreview } from "./flacon-svg-fallback";

const LazyFlaconScene = dynamic(() => import("./flacon-scene"), {
  ssr: false,
});

interface FlaconCanvasLoaderProps {
  perfume: Perfume;
  studioSize: BottleVolume;
  engraveText: string;
  uncapped: boolean;
  zoomed: boolean;
  activeNoteStage: OlfactoryStage;
  sprayTick: number;
  refillTick: number;
  onSpray: () => void;
}

/**
 * Lazily mounts the sculpted Canvas 2D crystal flacon once scrolled near the
 * viewport, shows an SVG flacon placeholder immediately, and pauses offscreen.
 */
export function FlaconCanvasLoader(props: FlaconCanvasLoaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad3D(true);
      setInView(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad3D(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.02 },
    );

    loadObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-[2] flex h-[360px] w-full flex-1 items-center justify-center sm:h-[430px] lg:h-[460px]"
    >
      {shouldLoad3D ? (
        <LazyFlaconScene
          {...props}
          inView={inView}
          reducedMotion={reducedMotion}
        />
      ) : (
        <div
          id="bottle-stage"
          aria-label="Interactive 3D Crystal Perfume Bottle loading preview"
          className="flex h-[360px] w-full items-center justify-center sm:h-[430px] lg:h-[460px]"
        >
          <FlaconSvgPreview
            perfume={props.perfume}
            size={props.studioSize}
            monogram={props.engraveText}
            uncapped={props.uncapped}
            compact={false}
          />
        </div>
      )}
    </div>
  );
}
