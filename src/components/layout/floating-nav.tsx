"use client";

import type { MouseEvent } from "react";
import { scrollToSectionBelowNav, useStorefront } from "@/context/storefront-context";

const NAV_ITEMS = [
  { id: "top", label: "Pour" },
  { id: "studio", label: "3D Flacon" },
  { id: "range", label: "Perfumes" },
  { id: "about", label: "About" },
] as const;

/**
 * Fixed floating pill header that adapts its contrast when liquid rises
 * behind it in the pour hero and keeps touch targets accessible on phones.
 */
export function FloatingNav() {
  const { navSubmerged } = useStorefront();

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    scrollToSectionBelowNav(targetId);
  };

  return (
    <header
      id="floating-nav"
      className={[
        "fixed top-3 left-1/2 z-50 -translate-x-1/2 sm:top-4",
        "w-[min(95vw,780px)] rounded-full border backdrop-blur-lg transition-colors duration-300",
        "flex items-center justify-between gap-2 px-3.5 py-2 sm:px-7 sm:py-2.5",
        "shadow-[0_10px_30px_rgba(22,25,28,0.08)]",
        navSubmerged
          ? "border-white/20 bg-[rgba(22,25,28,0.72)] text-[#f4f5f6]"
          : "border-[var(--border-hairline)] bg-[rgba(244,245,246,0.86)] text-ink",
      ].join(" ")}
    >
      <a
        href="#top"
        onClick={(e) => handleNavClick(e, "top")}
        className="shrink-0 font-display text-base font-extrabold tracking-[0.04em] text-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:text-[1.38rem]"
      >
        twel:ve
      </a>

      <nav className="flex items-center gap-1.5 sm:gap-5" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleNavClick(e, item.id)}
            className="inline-flex min-h-[40px] items-center whitespace-nowrap px-1.5 text-[11px] font-medium text-inherit opacity-85 transition-opacity hover:opacity-100 focus-visible:rounded-md focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current sm:px-2 sm:text-sm"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
