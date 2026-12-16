import { afterEach, describe, expect, it, vi } from "vitest";
import { trackStorefrontEvent } from "./analytics";

describe("trackStorefrontEvent", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("sends structured events via navigator.sendBeacon when available", () => {
    const sendBeacon = vi.fn().mockReturnValue(true);
    vi.stubGlobal("navigator", { sendBeacon });
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    trackStorefrontEvent("flacon_spray", {
      perfumeId: 1,
      perfumeName: "Azure Tide",
      noteStage: "top",
      source: "studio",
    });

    expect(sendBeacon).toHaveBeenCalledTimes(1);
    expect(sendBeacon.mock.calls[0][0]).toBe("/api/events");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("falls back to keepalive fetch when sendBeacon returns false", () => {
    const sendBeacon = vi.fn().mockReturnValue(false);
    vi.stubGlobal("navigator", { sendBeacon });
    const fetchSpy = vi.fn().mockResolvedValue(new Response(null, { status: 202 }));
    vi.stubGlobal("fetch", fetchSpy);

    trackStorefrontEvent("whatsapp_order_click", {
      perfumeId: 4,
      volume: "50",
      source: "catalog",
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/events");
    expect(init.method).toBe("POST");
    expect(init.keepalive).toBe(true);
  });

  it("does not throw if sendBeacon throws", () => {
    vi.stubGlobal("navigator", {
      sendBeacon: () => {
        throw new Error("beacon blocked");
      },
    });

    expect(() =>
      trackStorefrontEvent("pour_complete", { source: "hero" }),
    ).not.toThrow();
  });
});
