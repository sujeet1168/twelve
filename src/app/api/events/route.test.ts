import { describe, expect, it } from "vitest";
import { POST } from "./route";

describe("POST /api/events", () => {
  it("accepts valid storefront analytics events", async () => {
    const req = new Request("http://127.0.0.1:3000/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "whatsapp_order_click",
        perfumeId: 1,
        perfumeName: "Azure Tide",
        volume: "50",
        source: "studio",
        hasCustomMonogram: true,
        timestamp: new Date().toISOString(),
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(202);
    const data = (await res.json()) as { ok: boolean; event: string };
    expect(data).toEqual({ ok: true, event: "whatsapp_order_click" });
  });

  it("rejects unknown event types with 400", async () => {
    const req = new Request("http://127.0.0.1:3000/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "unknown_event" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("rejects malformed JSON with 400", async () => {
    const req = new Request("http://127.0.0.1:3000/api/events", {
      method: "POST",
      body: "{bad json",
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("rejects non-integer perfumeId and unsupported volume with 400", async () => {
    const badIdReq = new Request("http://127.0.0.1:3000/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "swatch_select", perfumeId: 1.5 }),
    });
    expect((await POST(badIdReq)).status).toBe(400);

    const badVolumeReq = new Request("http://127.0.0.1:3000/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "whatsapp_order_click", volume: "100" }),
    });
    expect((await POST(badVolumeReq)).status).toBe(400);
  });
});
