import type { Garden, Site } from "@/types/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/animation/TextReveal";
import { GardenGallery } from "@/components/garden/GardenGallery";

export function GardenShowcaseSection({
  site,
  gardens,
}: {
  site: Site;
  gardens: Garden[];
}) {
  return (
    <section
      id="spaces"
      data-bg="#dcd8cc"
      data-fg="#171a17"
      className="py-28 sm:py-40"
      aria-label="Garden showcase"
    >
      <div className="mx-auto mb-20 max-w-7xl px-6 lg:px-10">
        <SectionLabel>{site.showcase.label}</SectionLabel>
        <TextReveal
          as="h2"
          label={site.showcase.title}
          lines={[site.showcase.title]}
          className="display mt-6 text-5xl italic sm:text-7xl"
        />
      </div>
      <GardenGallery gardens={gardens} />
    </section>
  );
}
