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
    <div className="w-[1440px] relative bg-white mx-auto">
      <div className="flex flex-col justify-start items-start w-[1440px] absolute left-0 top-[72px]">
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
      <Header />
    </div>
  );
}
