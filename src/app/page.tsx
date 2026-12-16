import { AboutAtelier } from "@/components/about/about-atelier";
import { PerfumeCatalog } from "@/components/catalog/perfume-catalog";
import { PourHero } from "@/components/hero/pour-hero";
import { FloatingNav } from "@/components/layout/floating-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { PerfumeLoader } from "@/components/loader/perfume-loader";
import { FlaconStudio } from "@/components/studio/flacon-studio";
import { StorefrontProvider } from "@/context/storefront-context";
import { resolveStorefrontConfig } from "@/lib/config";

export default function HomePage() {
  const config = resolveStorefrontConfig(process.env);

  return (
    <>
      <PerfumeLoader />
      <StorefrontProvider config={config}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#f4f5f6] focus:shadow-lg"
        >
          Skip to content
        </a>
        <FloatingNav />
        <main id="main-content">
          <PourHero />
          <FlaconStudio />
          <PerfumeCatalog />
          <AboutAtelier />
        </main>
        <SiteFooter />
      </StorefrontProvider>
    </>
  );
}
