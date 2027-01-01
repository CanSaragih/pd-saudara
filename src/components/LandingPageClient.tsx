"use client";

import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Navbar } from "./Navbar";
import { HeroPortalSection } from "./HeroPortalSection";
import { SteelFactsPanoramaSection } from "./SteelFactsPanoramaSection";
import { ManifestoSection } from "./ManifestoSection";
import { SteelDeepDiveSection } from "./SteelDeepDiveSection";
import { SteelShowcaseSection } from "./SteelShowcaseSection";
import { SteelAssemblyStepsSection } from "./SteelAssemblyStepsSection";
import { PricePreviewSection } from "./PricePreviewSection";
import { SteelYardMosaicSection } from "./SteelYardMosaicSection";
import { LocationSection } from "./LocationSection";
import { FaqClosingFooter } from "./FaqClosingFooter";
import { FloatingMagneticBackToTop } from "./MagneticBackToTop";

export function LandingPageClient() {
  return (
    <SmoothScrollProvider>
      <Navbar activePath="/" />
      <main id="konten-utama">
        <HeroPortalSection />
        <SteelFactsPanoramaSection />
        <ManifestoSection />
        <SteelDeepDiveSection />
        <SteelShowcaseSection />
        <SteelAssemblyStepsSection />
        <PricePreviewSection />
        <SteelYardMosaicSection />
        <LocationSection />
        <FaqClosingFooter />
      </main>
      <FloatingMagneticBackToTop />
    </SmoothScrollProvider>
  );
}
