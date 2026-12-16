import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PerfumeCatalog } from "@/components/catalog/perfume-catalog";
import { StorefrontProvider, useStorefront } from "./storefront-context";

afterEach(() => {
  cleanup();
});

function StudioProbe() {
  const { selectedPerfume, studioSize, engraveText, config } = useStorefront();
  return (
    <div data-testid="probe">
      {selectedPerfume.name}|{studioSize}|{engraveText}|{config.whatsappPhone}
    </div>
  );
}

describe("StorefrontProvider and PerfumeCatalog", () => {
  it("renders all 12 perfumes and filters by family", () => {
    render(
      <StorefrontProvider config={{ whatsappPhone: "919876543210" }}>
        <StudioProbe />
        <PerfumeCatalog />
      </StorefrontProvider>,
    );

    expect(screen.getAllByRole("article")).toHaveLength(12);

    fireEvent.click(screen.getByRole("tab", { name: "Spiced & Oud" }));
    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.getByText("twel:ve · Velvet Oud")).toBeTruthy();
  });

  it("updates active studio perfume when clicking Inspect on a catalog card", () => {
    render(
      <StorefrontProvider config={{ whatsappPhone: "919876543210" }}>
        <StudioProbe />
        <PerfumeCatalog />
      </StorefrontProvider>,
    );

    fireEvent.click(
      screen.getByTitle("Inspect twel:ve · Ember Field in 3D"),
    );

    expect(screen.getByTestId("probe").textContent).toBe(
      "Ember Field|50|twel:ve|919876543210",
    );
  });

  it("throws a clear error when useStorefront is used outside StorefrontProvider", () => {
    expect(() => render(<StudioProbe />)).toThrow(
      "useStorefront must be used inside a StorefrontProvider",
    );
  });
});
