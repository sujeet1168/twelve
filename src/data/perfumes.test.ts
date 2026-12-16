import { describe, expect, it } from "vitest";
import {
  getPerfumeById,
  PERFUME_FAMILIES,
  PERFUMES,
  POUR_CHAPTERS,
} from "./perfumes";

describe("perfumes catalog data", () => {
  it("contains 12 unique editions with valid INR pricing and color tokens", () => {
    expect(PERFUMES).toHaveLength(12);

    const ids = new Set(PERFUMES.map((p) => p.id));
    const numbers = new Set(PERFUMES.map((p) => p.no));
    expect(ids.size).toBe(12);
    expect(numbers.size).toBe(12);

    for (const perfume of PERFUMES) {
      expect(PERFUME_FAMILIES).toContain(perfume.family);
      expect(perfume.price10).toBeGreaterThan(0);
      expect(perfume.price50).toBeGreaterThan(perfume.price10);
      expect(perfume.liquidTop).toMatch(/^#[0-9a-f]{6}$/i);
      expect(perfume.liquidBot).toMatch(/^#[0-9a-f]{6}$/i);
      expect(perfume.meniscus).toMatch(/^#[0-9a-f]{6}$/i);
      expect(perfume.notes.top.length).toBeGreaterThan(0);
      expect(perfume.notes.heart.length).toBeGreaterThan(0);
      expect(perfume.notes.base.length).toBeGreaterThan(0);
    }
  });

  it("defines 3 pour chapters for the hero narrative", () => {
    expect(POUR_CHAPTERS).toHaveLength(3);
  });

  it("returns the matching perfume by id and falls back to the first edition", () => {
    expect(getPerfumeById(4).name).toBe("Ember Field");
    expect(getPerfumeById(999).id).toBe(1);
    expect(getPerfumeById(-1).id).toBe(1);
  });
});
