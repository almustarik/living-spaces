import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { gardens } from "@/lib/content";
import { RouteFrame } from "@/components/ui/RouteFrame";

export function generateStaticParams() {
  return gardens.map((garden) => ({ slug: garden.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const garden = gardens.find((item) => item.slug === slug);
  return garden
    ? { title: `${garden.title} — MOSS & MORTAR`, description: garden.description }
    : {};
}

export default async function GardenDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const gardenIndex = gardens.findIndex((item) => item.slug === slug);
  if (gardenIndex < 0) notFound();
  const garden = gardens[gardenIndex];
  const nextGarden = gardens[(gardenIndex + 1) % gardens.length];

  return (
    <RouteFrame>
      <main className="route-shell">
        <section className="relative min-h-svh overflow-hidden bg-charcoal text-offwhite">
          <Image src={garden.coverImage} alt={garden.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-charcoal/45" />
          <div className="absolute inset-6 border border-offwhite/25 sm:inset-8" />
          <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-between px-10 pb-12 pt-32 sm:px-14 sm:pb-16">
            <Link href="/gardens" className="route-kicker flex w-fit items-center gap-3 text-offwhite/70 hover:text-lime">
              <ArrowLeft size={15} /> Space Index
            </Link>
            <div>
              <div className="mb-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-offwhite/25 pb-5">
                <p className="route-kicker text-lime">{garden.category}</p>
                <p className="route-kicker text-offwhite/55">{garden.location}</p>
                <p className="route-kicker text-offwhite/55">{garden.year}</p>
              </div>
              <h1 className="display max-w-6xl text-[clamp(5rem,15vw,13rem)] leading-[0.72]">{garden.title}</h1>
              <p className="display mt-8 max-w-2xl text-3xl italic text-offwhite/72 sm:text-4xl">{garden.mood}</p>
            </div>
          </div>
        </section>

        <section className="editorial-grid px-6 py-24 sm:px-10 sm:py-36">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[15rem_1fr]">
              <div className="route-kicker space-y-4 text-charcoal/48">
                <p>{garden.area}</p>
                <p>{garden.year}</p>
                <div className="flex gap-2 pt-5">
                  {garden.palette.map((color) => (
                    <span key={color} className="h-8 w-8 rounded-full border border-charcoal/10" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
              <p className="display max-w-4xl text-5xl leading-[0.95] sm:text-7xl">{garden.intro}</p>
            </div>

            <div className="mt-24 grid border-y border-charcoal/20 md:grid-cols-3">
              {garden.facts.map((fact) => (
                <div key={fact.label} className="border-b border-charcoal/20 py-10 md:border-b-0 md:border-r md:px-8 first:pl-0 last:border-r-0">
                  <p className="display text-7xl italic text-moss">{fact.value}</p>
                  <p className="route-kicker mt-4 text-charcoal/48">{fact.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-28 grid gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <p className="route-kicker text-charcoal/45">01 · The constraint</p>
                <p className="mt-7 text-xl leading-9 text-charcoal/72 sm:text-2xl">{garden.challenge}</p>
              </div>
              <div>
                <p className="route-kicker text-charcoal/45">02 · The response</p>
                <p className="mt-7 text-xl leading-9 text-charcoal/72 sm:text-2xl">{garden.response}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-charcoal px-4 py-4 sm:px-6 sm:py-6">
          <div className="mx-auto grid max-w-[1600px] gap-4 md:grid-cols-12 md:grid-rows-2">
            {garden.gallery.map((image, index) => (
              <div
                key={image}
                className={`relative overflow-hidden ${index === 0 ? "aspect-[4/3] md:col-span-8 md:row-span-2 md:aspect-auto md:min-h-[70rem]" : "aspect-[4/3] md:col-span-4 md:aspect-auto md:min-h-[34rem]"}`}
              >
                <Image src={image} alt={`${garden.title} detail ${index + 1}`} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-24 sm:px-10 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
            <div>
              <p className="route-kicker text-charcoal/45">Services</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {garden.services.map((service) => <span key={service} className="rounded-full border border-charcoal/25 px-5 py-3 text-sm">{service}</span>)}
              </div>
            </div>
            <div>
              <p className="route-kicker text-charcoal/45">Plant palette</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {garden.plantsUsed.map((name) => {
                  const plant = name.toLowerCase().replaceAll(" ", "-");
                  return <Link key={name} href={`/plants/${plant}`} className="rounded-full bg-moss px-5 py-3 text-sm text-offwhite transition hover:bg-charcoal">{name}</Link>;
                })}
              </div>
            </div>
          </div>
        </section>

        <Link href={`/gardens/${nextGarden.slug}`} className="group block bg-lime px-6 py-24 text-charcoal sm:px-10 sm:py-32">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-10">
            <div>
              <p className="route-kicker">Next space</p>
              <p className="display mt-7 text-[clamp(4rem,10vw,9rem)] leading-[0.78]">{nextGarden.title}</p>
            </div>
            <ArrowUpRight className="mb-2 h-10 w-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
          </div>
        </Link>
      </main>
    </RouteFrame>
  );
}
