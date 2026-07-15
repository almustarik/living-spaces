import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { plants } from "@/lib/content";
import { RouteFrame } from "@/components/ui/RouteFrame";

export function generateStaticParams() {
  return plants.map((plant) => ({ slug: plant.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plant = plants.find((item) => item.slug === slug);
  return plant ? { title: `${plant.name} — Plant Index`, description: plant.shortDescription } : {};
}

export default async function PlantDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plantIndex = plants.findIndex((item) => item.slug === slug);
  if (plantIndex < 0) notFound();
  const plant = plants[plantIndex];
  const nextPlant = plants[(plantIndex + 1) % plants.length];

  const dossier = [
    ["Light", plant.sunlight],
    ["Water", plant.watering],
    ["Humidity", plant.humidity],
    ["Temperature", plant.temperature],
    ["Growth", plant.growth],
    ["Safety", plant.toxicity],
  ];

  return (
    <RouteFrame>
      <main className="route-shell">
        <section className="min-h-svh bg-charcoal text-offwhite lg:grid lg:grid-cols-2">
          <div className="relative flex min-h-[70svh] flex-col justify-between px-6 pb-12 pt-32 sm:px-10 lg:min-h-svh lg:px-14 lg:pb-16">
            <Link href="/plants" className="route-kicker flex w-fit items-center gap-3 text-offwhite/70 hover:text-lime"><ArrowLeft size={15} /> Plant Index</Link>
            <div>
              <p className="route-kicker mb-7 text-lime">Specimen {String(plantIndex + 1).padStart(2, "0")} · {plant.category}</p>
              <h1 className="display text-[clamp(5rem,11vw,10rem)] leading-[0.72]">{plant.name}</h1>
              <p className="display mt-8 text-3xl italic text-offwhite/52 sm:text-4xl">{plant.scientificName}</p>
              <div className="mt-10 flex flex-wrap gap-2">
                {plant.environment.map((place) => <span key={place} className="route-kicker rounded-full border border-offwhite/20 px-4 py-3 text-offwhite/65">{place}</span>)}
              </div>
            </div>
          </div>
          <div className="relative min-h-[70svh] overflow-hidden lg:min-h-svh">
            <Image src={plant.image} alt={plant.name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-6 border border-offwhite/25" />
            <p className="route-kicker absolute bottom-10 right-10 rounded-full bg-lime px-5 py-4 text-charcoal">{plant.difficulty} care</p>
          </div>
        </section>

        <section className="editorial-grid px-6 py-24 sm:px-10 sm:py-36">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[16rem_1fr]">
              <div>
                <p className="route-kicker text-charcoal/45">Native range</p>
                <p className="mt-4 text-lg">{plant.nativeTo}</p>
              </div>
              <p className="display max-w-4xl text-5xl leading-[0.96] sm:text-7xl">{plant.longDescription}</p>
            </div>

            <div className="mt-24 grid border-l border-t border-charcoal/20 sm:grid-cols-2 lg:grid-cols-3">
              {dossier.map(([label, value]) => (
                <div key={label} className="min-h-44 border-b border-r border-charcoal/20 p-7 sm:p-9">
                  <p className="route-kicker text-charcoal/42">{label}</p>
                  <p className="display mt-8 text-3xl sm:text-4xl">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-24 grid gap-8 lg:grid-cols-2">
              <div className="bg-moss p-8 text-offwhite sm:p-12">
                <p className="route-kicker text-lime">Studio care note</p>
                <p className="display mt-10 text-4xl italic leading-[1] sm:text-5xl">“{plant.careTip}”</p>
              </div>
              <div className="border border-charcoal/20 p-8 sm:p-12">
                <p className="route-kicker text-charcoal/45">How we use it</p>
                <p className="mt-10 text-xl leading-9 text-charcoal/72 sm:text-2xl">{plant.displayUse}</p>
              </div>
            </div>
          </div>
        </section>

        <Link href={`/plants/${nextPlant.slug}`} className="group block bg-lime px-6 py-24 text-charcoal sm:px-10 sm:py-32">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-10">
            <div>
              <p className="route-kicker">Next resident</p>
              <p className="display mt-7 text-[clamp(4rem,10vw,9rem)] leading-[0.78]">{nextPlant.name}</p>
            </div>
            <ArrowUpRight className="mb-2 h-10 w-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
          </div>
        </Link>
      </main>
    </RouteFrame>
  );
}
