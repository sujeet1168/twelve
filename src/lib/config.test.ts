import { describe, expect, it } from "vitest";
import { DEFAULT_WHATSAPP_PHONE, resolveStorefrontConfig } from "./config";

describe("resolveStorefrontConfig", () => {
  it("falls back to the default WhatsApp phone when unset", () => {
    expect(resolveStorefrontConfig({})).toEqual({
      whatsappPhone: DEFAULT_WHATSAPP_PHONE,
    });
  });

  it("prefers WHATSAPP_PHONE over NEXT_PUBLIC_WHATSAPP_PHONE and strips formatting", () => {
    expect(
      resolveStorefrontConfig({
        WHATSAPP_PHONE: "+91 99887-76655",
        NEXT_PUBLIC_WHATSAPP_PHONE: "911111111111",
      }),
    ).toEqual({
      whatsappPhone: "919988776655",
    });
  });
});
