import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StorefrontProvider } from "@/context/storefront-context";
import { FlaconStudio } from "./flacon-studio";

vi.mock("./flacon-canvas-loader", () => ({
  FlaconCanvasLoader: ({
    perfume,
    studioSize,
    engraveText,
    uncapped,
    zoomed,
  }: {
    perfume: { name: string };
    studioSize: string;
    engraveText: string;
    uncapped: boolean;
    zoomed: boolean;
  }) => (
    <div data-testid="mock-flacon-stage">
      {perfume.name}|{studioSize}|{engraveText}|{uncapped ? "uncapped" : "capped"}|
      {zoomed ? "zoomed" : "normal"}
    </div>
  ),
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("FlaconStudio", () => {
  it("renders 12 scent tabs, updates WhatsApp URL on monogram/size change, and handles controls", () => {
    vi.useFakeTimers();

    render(
      <StorefrontProvider config={{ whatsappPhone: "919900112233" }}>
        <FlaconStudio />
      </StorefrontProvider>,
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(12);

    // Switch fragrance to Ember Field
    fireEvent.click(screen.getByRole("tab", { name: /Ember Field/i }));
    expect(
      screen.getByRole("heading", { name: "twel:ve · Ember Field" }),
    ).toBeTruthy();

    // Customize glass monogram and switch to 10 ml
    const monogramInput = screen.getByLabelText("Silk-Screened Glass Monogram");
    fireEvent.change(monogramInput, { target: { value: "AARAV" } });
    fireEvent.click(screen.getByRole("button", { name: /10 ml/i }));

    const waLink = screen.getByRole("link", { name: /Order on WhatsApp/i });
    const decodedHref = decodeURIComponent(waLink.getAttribute("href") ?? "");
    expect(decodedHref).toContain("https://wa.me/919900112233?text=");
    expect(decodedHref).toContain("Ember Field");
    expect(decodedHref).toContain("10 ml");
    expect(decodedHref).toContain("₹999");
    expect(decodedHref).toContain("Bottle Monogram: AARAV");

    // Toggle uncap, zoom, and spray mist
    fireEvent.click(screen.getByRole("button", { name: "Uncap Flacon" }));
    expect(screen.getByRole("button", { name: "Recap Flacon" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "1.4× Glass Zoom" }));
    expect(screen.getByRole("button", { name: "1.0× Full View" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Heart/i }));
    expect(screen.getByText("✦ Charred Cedar")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(screen.queryByText("✦ Charred Cedar")).toBeNull();
  });
});
