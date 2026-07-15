import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const entries = [
  {
    number: "01",
    title: "Garden Index",
    note: "Six exterior and interior studies",
    href: "/gardens",
    image: "/images/gardens/rooftop-lounge.jpg",
  },
  {
    number: "02",
    title: "Plant Index",
    note: "Eight ornamental residents",
    href: "/plants",
    image: "/images/plants/monstera.jpg",
  },
  {
    number: "03",
    title: "Field Notes",
    note: "Design and care journal",
    href: "/journal",
    image: "/images/gardens/balcony-detail.jpg",
  },
];

export function EditorialIndexSection() {
  return (
    <section className="bg-[#10140f] px-6 pb-28 pt-20 text-offwhite sm:px-10 sm:pb-36" data-bg="#10140f" data-fg="#f1efe7">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between border-b border-offwhite/20 pb-5">
          <p className="route-kicker text-lime">Explore the living archive</p>
          <p className="display text-4xl italic text-offwhite/25">Index / 01—03</p>
        </div>
        <div>
          {entries.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              className="group relative grid min-h-32 items-center gap-4 overflow-hidden border-b border-offwhite/15 py-7 sm:grid-cols-[5rem_1fr_18rem_3rem] sm:py-9"
            >
              <div className="absolute right-[18%] top-1/2 hidden h-56 w-44 -translate-y-1/2 rotate-3 overflow-hidden opacity-0 transition-all duration-700 group-hover:rotate-0 group-hover:opacity-70 lg:block">
                <Image src={entry.image} alt="" fill sizes="11rem" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              </div>
              <span className="route-kicker text-offwhite/35">{entry.number}</span>
              <h2 className="display text-5xl transition-transform duration-700 group-hover:translate-x-4 sm:text-7xl lg:text-8xl">{entry.title}</h2>
              <p className="route-kicker relative z-10 text-offwhite/42">{entry.note}</p>
              <ArrowUpRight className="hidden transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 sm:block" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
