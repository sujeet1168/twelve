import type { Perfume } from "@/data/perfumes";

export type BottleVolume = "10" | "50";

export const DEFAULT_MONOGRAM = "twel:ve";
export const MAX_MONOGRAM_LENGTH = 16;

export function formatINR(amount: number): string {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function normalizeMonogram(rawText: string): string {
  const trimmed = rawText.trim().slice(0, MAX_MONOGRAM_LENGTH);
  return trimmed.length > 0 ? trimmed.toLowerCase() : DEFAULT_MONOGRAM;
}

export function buildWhatsAppUrl(
  perfume: Perfume,
  size: BottleVolume,
  monogram: string,
  whatsappPhone: string,
): string {
  const price = size === "10" ? perfume.price10 : perfume.price50;
  const customText = monogram.trim().slice(0, MAX_MONOGRAM_LENGTH);
  const monogramLine =
    customText && customText.toLowerCase() !== DEFAULT_MONOGRAM
      ? `\n• Bottle Monogram: ${customText}`
      : "";

  const message =
    `Hello twel:ve, I would like to order:\n` +
    `• Perfume: twel:ve · ${perfume.name} (${perfume.no})\n` +
    `• Volume: ${size} ml Extrait de Parfum\n` +
    `• Price: ${formatINR(price)}${monogramLine}`;

  return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export function lerpHexColor(hexA: string, hexB: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const a = Number.parseInt(hexA.replace("#", ""), 16);
  const b = Number.parseInt(hexB.replace("#", ""), 16);
  const rA = (a >> 16) & 255;
  const gA = (a >> 8) & 255;
  const bA = a & 255;
  const rB = (b >> 16) & 255;
  const gB = (b >> 8) & 255;
  const bB = b & 255;
  const r = Math.round(rA + (rB - rA) * clamped);
  const g = Math.round(gA + (gB - gA) * clamped);
  const bl = Math.round(bA + (bB - bA) * clamped);
  return `rgb(${r}, ${g}, ${bl})`;
}
