import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { StorefrontProvider } from "@/context/storefront-context";
import { FloatingNav } from "./floating-nav";

afterEach(() => {
  cleanup();
});

describe("FloatingNav", () => {
  it("renders brand and primary section navigation links", () => {
    render(
      <StorefrontProvider config={{ whatsappPhone: "919876543210" }}>
        <FloatingNav />
      </StorefrontProvider>,
    );

    const nav = screen.getByRole("navigation", { name: "Primary Navigation" });
    expect(nav).toBeTruthy();
    expect(screen.getByRole("link", { name: "twel:ve" }).getAttribute("href")).toBe("#top");
    expect(screen.getByRole("link", { name: "Pour" }).getAttribute("href")).toBe("#top");
    expect(screen.getByRole("link", { name: "3D Flacon" }).getAttribute("href")).toBe("#studio");
    expect(screen.getByRole("link", { name: "Perfumes" }).getAttribute("href")).toBe("#range");
    expect(screen.getByRole("link", { name: "About" }).getAttribute("href")).toBe("#about");
  });
});
