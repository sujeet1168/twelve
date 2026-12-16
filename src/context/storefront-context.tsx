"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  getPerfumeById,
  type OlfactoryStage,
  type Perfume,
  type PerfumeFamily,
} from "@/data/perfumes";
import { trackStorefrontEvent } from "@/lib/analytics";
import type { StorefrontConfig } from "@/lib/config";
import type { BottleVolume } from "@/lib/format";

export type CatalogFilter = "all" | PerfumeFamily;

export interface StorefrontState {
  config: StorefrontConfig;
  selectedId: number;
  selectedPerfume: Perfume;
  studioSize: BottleVolume;
  activeNoteStage: OlfactoryStage;
  engraveText: string;
  zoomed: boolean;
  uncapped: boolean;
  filter: CatalogFilter;
  cardSizes: Record<number, BottleVolume>;
  navSubmerged: boolean;
  sprayTick: number;
  sprayBadge: string | null;
  refillTick: number;
  selectPerfume: (id: number, options?: { scrollToStudio?: boolean; source?: "studio" | "catalog" }) => void;
  setStudioSize: (size: BottleVolume) => void;
  setActiveNoteStage: (stage: OlfactoryStage) => void;
  setEngraveText: (text: string) => void;
  toggleZoom: () => void;
  toggleUncap: () => void;
  triggerSpray: (stage?: OlfactoryStage) => void;
  setFilter: (filter: CatalogFilter) => void;
  setCardSize: (perfumeId: number, size: BottleVolume) => void;
  setNavSubmerged: (submerged: boolean) => void;
}

const StorefrontContext = createContext<StorefrontState | null>(null);

interface StorefrontProviderProps {
  config: StorefrontConfig;
  children: ReactNode;
}

export function scrollToSectionBelowNav(sectionId: string): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const target = document.getElementById(sectionId);
  if (!target) return;
  const nav = document.getElementById("floating-nav");
  const navOffset = nav ? nav.offsetHeight + 24 : 96;
  const y = target.getBoundingClientRect().top + window.scrollY - navOffset;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

/**
 * Provides shared interactive storefront state across client islands while
 * keeping root App Router layouts and pages as Server Components.
 */
export function StorefrontProvider({ config, children }: StorefrontProviderProps) {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [studioSize, setStudioSize] = useState<BottleVolume>("50");
  const [activeNoteStage, setActiveNoteStage] = useState<OlfactoryStage>("top");
  const [engraveText, setEngraveText] = useState<string>("twel:ve");
  const [zoomed, setZoomed] = useState<boolean>(false);
  const [uncapped, setUncapped] = useState<boolean>(false);
  const [filter, setFilterState] = useState<CatalogFilter>("all");
  const [cardSizes, setCardSizes] = useState<Record<number, BottleVolume>>({});
  const [navSubmerged, setNavSubmerged] = useState<boolean>(false);
  const [sprayTick, setSprayTick] = useState<number>(0);
  const [sprayBadge, setSprayBadge] = useState<string | null>(null);
  const [refillTick, setRefillTick] = useState<number>(0);
  const badgeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (badgeTimerRef.current !== null) {
        window.clearTimeout(badgeTimerRef.current);
      }
    };
  }, []);

  const selectedPerfume = useMemo(() => getPerfumeById(selectedId), [selectedId]);

  const selectPerfume = useCallback(
    (
      id: number,
      options: { scrollToStudio?: boolean; source?: "studio" | "catalog" } = {},
    ) => {
      const perfume = getPerfumeById(id);
      setSelectedId(perfume.id);
      setRefillTick((tick) => tick + 1);

      trackStorefrontEvent(
        options.source === "catalog" ? "card_inspect" : "swatch_select",
        {
          perfumeId: perfume.id,
          perfumeName: perfume.name,
          source: options.source ?? "studio",
        },
      );

      if (options.scrollToStudio) {
        scrollToSectionBelowNav("studio");
      }
    },
    [],
  );

  const toggleZoom = useCallback(() => {
    setZoomed((prev) => !prev);
  }, []);

  const toggleUncap = useCallback(() => {
    setUncapped((prev) => !prev);
  }, []);

  const triggerSpray = useCallback(
    (stage?: OlfactoryStage) => {
      const nextStage = stage ?? activeNoteStage;
      if (stage) {
        setActiveNoteStage(stage);
      }
      setUncapped(true);
      setSprayTick((tick) => tick + 1);

      const noteLabel = selectedPerfume.notes[nextStage] || selectedPerfume.notes.top;
      setSprayBadge(`✦ ${noteLabel}`);
      if (badgeTimerRef.current !== null) {
        window.clearTimeout(badgeTimerRef.current);
      }
      badgeTimerRef.current = window.setTimeout(() => {
        setSprayBadge(null);
      }, 1150);

      trackStorefrontEvent("flacon_spray", {
        perfumeId: selectedPerfume.id,
        perfumeName: selectedPerfume.name,
        noteStage: nextStage,
        source: "studio",
      });
    },
    [activeNoteStage, selectedPerfume],
  );

  const setFilter = useCallback((nextFilter: CatalogFilter) => {
    setFilterState(nextFilter);
    trackStorefrontEvent("filter_change", {
      family: nextFilter,
      source: "catalog",
    });
  }, []);

  const setCardSize = useCallback((perfumeId: number, size: BottleVolume) => {
    setCardSizes((prev) => ({ ...prev, [perfumeId]: size }));
  }, []);

  const value = useMemo<StorefrontState>(
    () => ({
      config,
      selectedId,
      selectedPerfume,
      studioSize,
      activeNoteStage,
      engraveText,
      zoomed,
      uncapped,
      filter,
      cardSizes,
      navSubmerged,
      sprayTick,
      sprayBadge,
      refillTick,
      selectPerfume,
      setStudioSize,
      setActiveNoteStage,
      setEngraveText,
      toggleZoom,
      toggleUncap,
      triggerSpray,
      setFilter,
      setCardSize,
      setNavSubmerged,
    }),
    [
      config,
      selectedId,
      selectedPerfume,
      studioSize,
      activeNoteStage,
      engraveText,
      zoomed,
      uncapped,
      filter,
      cardSizes,
      navSubmerged,
      sprayTick,
      sprayBadge,
      refillTick,
      selectPerfume,
      toggleZoom,
      toggleUncap,
      triggerSpray,
      setFilter,
      setCardSize,
    ],
  );

  return (
    <StorefrontContext.Provider value={value}>
      {children}
    </StorefrontContext.Provider>
  );
}

export function useStorefront(): StorefrontState {
  const ctx = useContext(StorefrontContext);
  if (!ctx) {
    throw new Error("useStorefront must be used inside a StorefrontProvider");
  }
  return ctx;
}
