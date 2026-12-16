import { describe, expect, it } from "vitest";
import { PERFUMES } from "@/data/perfumes";
import {
  buildWhatsAppUrl,
  formatINR,
  lerpHexColor,
  normalizeMonogram,
} from "./format";

describe("format helpers", () => {
  it("formats INR amounts with Indian grouping", () => {
    expect(formatINR(899)).toBe("₹899");
    expect(formatINR(2899)).toBe("₹2,899");
    expect(formatINR(125000)).toBe("₹1,25,000");
  });

  it("normalizes monograms and falls back to twel:ve when blank", () => {
    expect(normalizeMonogram("")).toBe("twel:ve");
    expect(normalizeMonogram("   ")).toBe("twel:ve");
    expect(normalizeMonogram("  AARAV  ")).toBe("aarav");
    expect(normalizeMonogram("12345678901234567890")).toHaveLength(16);
  });

  it("builds WhatsApp order links with optional custom monogram", () => {
    const azure = PERFUMES[0];
    const defaultUrl = buildWhatsAppUrl(azure, "50", "twel:ve", "919876543210");
    expect(defaultUrl).toContain("https://wa.me/919876543210?text=");
    expect(decodeURIComponent(defaultUrl)).toContain("twel:ve · Azure Tide (NO. 01)");
    expect(decodeURIComponent(defaultUrl)).toContain("50 ml Extrait de Parfum");
    expect(decodeURIComponent(defaultUrl)).toContain("₹2,899");
    expect(decodeURIComponent(defaultUrl)).not.toContain("Bottle Monogram");

    const customUrl = buildWhatsAppUrl(azure, "10", "KIRA", "919900112233");
    expect(customUrl).toContain("https://wa.me/919900112233?text=");
    expect(decodeURIComponent(customUrl)).toContain("₹899");
    expect(decodeURIComponent(customUrl)).toContain("Bottle Monogram: KIRA");
  });

  it("interpolates hex colors cleanly at bounds", () => {
    expect(lerpHexColor("#000000", "#ffffff", 0)).toBe("rgb(0, 0, 0)");
    expect(lerpHexColor("#000000", "#ffffff", 1)).toBe("rgb(255, 255, 255)");
    expect(lerpHexColor("#000000", "#ffffff", 0.5)).toBe("rgb(128, 128, 128)");
  });
});
