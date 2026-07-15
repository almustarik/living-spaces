import { site, gardens, plants, processSteps } from "@/lib/content";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { ThemeShift } from "@/components/animation/ThemeShift";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { TransformationSection } from "@/components/sections/TransformationSection";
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
        <ManifestoSection site={site} />
        <TransformationSection site={site} />
        <GardenShowcaseSection site={site} gardens={gardens} />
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
