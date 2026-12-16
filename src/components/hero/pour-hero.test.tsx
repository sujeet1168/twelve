import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StorefrontProvider } from "@/context/storefront-context";
import { PourHero } from "./pour-hero";

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("PourHero", () => {
  it("renders editorial hero copy, pour counter, and primary action buttons", () => {
    render(
      <StorefrontProvider config={{ whatsappPhone: "919876543210" }}>
        <PourHero />
      </StorefrontProvider>,
    );

    expect(screen.getByRole("heading", { name: "twel:ve" })).toBeTruthy();
    expect(
      screen.getAllByText("Scroll or Hold to Pour • 0 ml / 50 ml").length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("button", { name: "Pour & Explore 3D" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Shop Perfumes" }).getAttribute("href"),
    ).toBe("#range");
  });
});
