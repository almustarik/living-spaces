import { site, gardens, plants, processSteps } from "@/lib/content";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { ThemeShift } from "@/components/animation/ThemeShift";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { EditorialIndexSection } from "@/components/sections/EditorialIndexSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { TransformationSection } from "@/components/sections/TransformationSection";
import { ClimateLabSection } from "@/components/sections/ClimateLabSection";
import { InteriorSpacesSection } from "@/components/sections/InteriorSpacesSection";
import { GardenShowcaseSection } from "@/components/sections/GardenShowcaseSection";
import { PlantCollectionSection } from "@/components/sections/PlantCollectionSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function Home() {
  return (
    <>
      <Header brand={site.brand} nav={site.nav} cta={site.cta} />
      <main>
        <HeroSection site={site} />
        <ServicesSection site={site} />
        <EditorialIndexSection />
        <ManifestoSection site={site} />
        <TransformationSection site={site} />
        <ClimateLabSection site={site} />
        <InteriorSpacesSection
          site={site}
          gardens={gardens.filter((garden) => garden.category.includes("Interior"))}
        />
        <GardenShowcaseSection site={site} gardens={gardens.filter((garden) => garden.featured)} />
        <PlantCollectionSection site={site} plants={plants} />
        <ProcessSection site={site} steps={processSteps} />
        <FinalCTASection site={site} />
      </main>
      <Footer site={site} />
      <ThemeShift />
      <SoundToggle />
    </>
  );
}
