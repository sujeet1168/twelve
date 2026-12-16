export const STOREFRONT_EVENT_NAMES = [
  "pour_complete",
  "swatch_select",
  "flacon_spray",
  "monogram_edit",
  "filter_change",
  "card_inspect",
  "whatsapp_order_click",
] as const;

export type StorefrontEventName = (typeof STOREFRONT_EVENT_NAMES)[number];

export interface StorefrontEventPayload {
  event: StorefrontEventName;
  perfumeId?: number;
  perfumeName?: string;
  volume?: "10" | "50";
  family?: string;
  noteStage?: "top" | "heart" | "base";
  source?: "studio" | "catalog" | "hero";
  hasCustomMonogram?: boolean;
  timestamp: string;
}

/**
 * Emits a privacy-safe storefront analytics event without blocking user
 * navigation or degrading rendering performance.
 */
export function trackStorefrontEvent(
  event: StorefrontEventName,
  details: Omit<StorefrontEventPayload, "event" | "timestamp"> = {},
): void {
  if (typeof window === "undefined") return;

  const payload: StorefrontEventPayload = {
    event,
    ...details,
    timestamp: new Date().toISOString(),
  };

  const body = JSON.stringify(payload);

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      const queued = navigator.sendBeacon("/api/events", blob);
      if (queued) return;
    }

    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Analytics must never interrupt storefront interactions.
  }
}
