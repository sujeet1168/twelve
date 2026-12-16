import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { StorefrontProvider } from "@/context/storefront-context";
import { AboutAtelier } from "./about-atelier";

afterEach(() => {
  cleanup();
});

describe("AboutAtelier", () => {
  it("renders the glass compounding house narrative, metrics, and navigation actions", () => {
    render(
      <StorefrontProvider config={{ whatsappPhone: "919876543210" }}>
        <AboutAtelier />
      </StorefrontProvider>,
    );

    expect(
      screen.getByRole("heading", { name: /Suspended Light in Mineral Glass/i }),
    ).toBeTruthy();
    expect(screen.getByText("Extrait Oil Load")).toBeTruthy();
    expect(screen.getByText("Cold Maceration")).toBeTruthy();
    expect(screen.getByText("Numbered Editions")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Inspect in 3D Studio/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Browse 12 Editions/i })).toBeTruthy();
  });
});
