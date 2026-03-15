import { Header } from "./sections/Header";
import { HeroSection } from "./sections/HeroSection";
import { TerrainDeJeuSection } from "./sections/TerrainDeJeuSection";
import { ParcoursClientSection } from "./sections/ParcoursClientSection";
import { TransformezVentesSection } from "./sections/TransformezVentesSection";
import { InterfaceUniqueSection } from "./sections/InterfaceUniqueSection";
import { PricingSection } from "./sections/PricingSection";
import { CatalogueJeuxSection } from "./sections/CatalogueJeuxSection";
import { CatalogueStatsSection } from "./sections/CatalogueStatsSection";
import { CTASection } from "./sections/CTASection";
import { Footer } from "./sections/Footer";

export default function Page() {
  return (
    <div className="w-full max-w-[1440px] relative bg-white mx-auto overflow-x-hidden">
      <Header />
      <div className="flex flex-col items-stretch w-full pt-[72px]">
        <HeroSection />
        <TerrainDeJeuSection />
        <ParcoursClientSection />
        <TransformezVentesSection />
        <InterfaceUniqueSection />
        <PricingSection />
        <CatalogueJeuxSection />
        <CatalogueStatsSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}
