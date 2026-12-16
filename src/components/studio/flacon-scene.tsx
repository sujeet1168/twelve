"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { OlfactoryStage, Perfume } from "@/data/perfumes";
import type { BottleVolume } from "@/lib/format";
import {
  createFlaconPhysics,
  renderCrystalFlaconFrame,
  spawnMistBurst,
  type FlaconPhysicsState,
} from "./flacon-renderer";

interface FlaconSceneProps {
  perfume: Perfume;
  studioSize: BottleVolume;
  engraveText: string;
  uncapped: boolean;
  zoomed: boolean;
  activeNoteStage: OlfactoryStage;
  sprayTick: number;
  refillTick: number;
  inView: boolean;
  reducedMotion: boolean;
  onSpray: () => void;
}

/**
 * Interactive sculpted crystal flacon canvas stage ported from the original
 * HTML prototype with high-DPI scaling, drag slosh physics, and offscreen pause.
 */
export default function FlaconScene({
  perfume,
  studioSize,
  engraveText,
  uncapped,
  zoomed,
  activeNoteStage,
  sprayTick,
  refillTick,
  inView,
  reducedMotion,
  onSpray,
}: FlaconSceneProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const physicsRef = useRef<FlaconPhysicsState>(createFlaconPhysics(uncapped));
  const sizeRef = useRef<{ width: number; height: number }>({
    width: 360,
    height: 430,
  });

  const latestPropsRef = useRef({
    perfume,
    studioSize,
    engraveText,
    uncapped,
    zoomed,
    inView,
    reducedMotion,
  });

  useEffect(() => {
    latestPropsRef.current = {
      perfume,
      studioSize,
      engraveText,
      uncapped,
      zoomed,
      inView,
      reducedMotion,
    };
  }, [
    perfume,
    studioSize,
    engraveText,
    uncapped,
    zoomed,
    inView,
    reducedMotion,
  ]);

  const lastSprayRef = useRef(0);
  const lastRefillRef = useRef(0);

  useEffect(() => {
    if (refillTick !== lastRefillRef.current) {
      lastRefillRef.current = refillTick;
      physicsRef.current.refillLevel = 0.16;
      physicsRef.current.sloshVel += 0.24;
    }
  }, [refillTick]);

  useEffect(() => {
    if (sprayTick !== lastSprayRef.current) {
      lastSprayRef.current = sprayTick;
      spawnMistBurst(physicsRef.current, perfume, activeNoteStage);
    }
  }, [sprayTick, perfume, activeNoteStage]);

  useEffect(() => {
    const stageEl = stageRef.current;
    const canvasEl = canvasRef.current;
    const ctx = canvasEl?.getContext("2d") ?? null;
    if (!stageEl || !canvasEl || !ctx) return;

    const resizeCanvas = () => {
      const rect = stageEl.getBoundingClientRect();
      const width = Math.max(240, rect.width);
      const height = Math.max(320, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height };
      canvasEl.width = Math.floor(width * dpr);
      canvasEl.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => resizeCanvas())
        : null;
    resizeObserver?.observe(stageEl);
    window.addEventListener("resize", resizeCanvas);

    let rafId = 0;
    let lastFrameTime = performance.now();

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      const current = latestPropsRef.current;
      if (!current.inView) return;

      renderCrystalFlaconFrame({
        ctx,
        width: sizeRef.current.width,
        height: sizeRef.current.height,
        dt,
        elapsed: now / 1000,
        perfume: current.perfume,
        studioSize: current.studioSize,
        engraveText: current.engraveText,
        uncapped: current.uncapped,
        zoomed: current.zoomed,
        reducedMotion: current.reducedMotion,
        physics: physicsRef.current,
      });
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const handlePointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const phys = physicsRef.current;
    phys.dragging = true;
    phys.lastX = e.clientX;
    phys.lastY = e.clientY;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer events without capture.
    }
  }, []);

  const handlePointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const phys = physicsRef.current;
    if (!phys.dragging) return;
    const dx = e.clientX - phys.lastX;
    const dy = e.clientY - phys.lastY;
    phys.lastX = e.clientX;
    phys.lastY = e.clientY;

    phys.targetTilt = Math.max(-0.56, Math.min(0.56, phys.targetTilt + dx * 0.0055));
    phys.targetPitch = Math.max(-0.5, Math.min(0.5, phys.targetPitch + dy * 0.004));
    phys.sloshVel -= dx * 0.013;
  }, []);

  const releaseDrag = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const phys = physicsRef.current;
    if (!phys.dragging) return;
    phys.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer events without capture.
    }
    phys.targetTilt = 0;
    phys.targetPitch = 0;
  }, []);

  return (
    <div
      ref={stageRef}
      id="bottle-stage"
      aria-label="Interactive 3D Crystal Perfume Bottle"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={releaseDrag}
      onPointerCancel={releaseDrag}
      onDoubleClick={onSpray}
      className="relative z-[2] h-[360px] w-full flex-1 cursor-grab touch-none select-none active:cursor-grabbing sm:h-[430px] lg:h-[460px]"
    >
      <canvas
        ref={canvasRef}
        id="bottle-canvas"
        className="block h-full w-full"
      />
    </div>
  );
}
