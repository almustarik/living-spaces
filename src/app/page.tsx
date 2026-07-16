import { site, gardens, plants } from "@/lib/content";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { ThemeShift } from "@/components/animation/ThemeShift";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SelectedSpacesSection } from "@/components/sections/SelectedSpacesSection";
import { OrnamentalEditSection } from "@/components/sections/OrnamentalEditSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function Home() {
  return (
    <>
      <Header brand={site.brand} nav={site.nav} cta={site.cta} />
      <main>
        <HeroSection site={site} />
        <ServicesSection site={site} />
        <SelectedSpacesSection
          gardens={gardens.filter((garden) =>
            ["floating-courtyard", "quiet-balcony", "window-canopy"].includes(garden.slug)
          )}
        />
        <OrnamentalEditSection
          plants={plants.filter((plant) =>
            ["monstera-deliciosa", "areca-palm", "snake-plant", "boston-fern", "bougainvillea"].includes(plant.slug)
          )}
        />
        <FinalCTASection site={site} />
      </main>
      <Footer site={site} />
      <ThemeShift />
    </>
  );
}
