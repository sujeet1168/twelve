import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { StorefrontProvider } from "@/context/storefront-context";
import { SiteFooter } from "./site-footer";

afterEach(() => {
  cleanup();
});

describe("SiteFooter", () => {
  it("renders footer navigation, active WhatsApp concierge CTA, and back to top button", () => {
    render(
      <StorefrontProvider config={{ whatsappPhone: "919988776655" }}>
        <SiteFooter />
      </StorefrontProvider>,
    );

    const footerNav = screen.getByRole("navigation", { name: "Footer Navigation" });
    expect(footerNav).toBeTruthy();
    expect(screen.getByRole("link", { name: "Compounding House" }).getAttribute("href")).toBe(
      "#about",
    );

    const waCta = screen.getByRole("link", { name: /WhatsApp Concierge/i });
    expect(waCta.getAttribute("href")).toContain("https://wa.me/919988776655");
    expect(screen.getByRole("button", { name: /Back to Top/i })).toBeTruthy();
  });
});
