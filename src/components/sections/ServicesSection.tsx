import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import type { Site } from "@/types/content";

export function ServicesSection({ site }: { site: Site }) {
  return (
    <section
      id="services"
      data-bg="#e7e1d4"
      data-fg="#171a17"
      className="editorial-grid bg-[#e7e1d4] px-4 py-24 text-charcoal sm:px-8 sm:py-36 lg:px-10 lg:py-44"
      aria-label="Rooftop, balcony and interior gardening services"
    >
      <div className="mx-auto max-w-[1500px]">
        <header className="grid gap-10 border-t border-charcoal/25 pt-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="route-kicker text-moss">{site.services.label}</p>
            <h2 className="display mt-7 text-[clamp(4.2rem,8.3vw,8.7rem)] leading-[0.78]">
              {site.services.title[0]}<br />
              <em className="text-moss">{site.services.title[1]}</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-charcoal/62 lg:col-span-3 lg:col-start-10">
            {site.services.supporting}
          </p>
        </header>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {site.services.items.map((service) => (
            <article key={service.number} className="group flex flex-col border border-charcoal/22 bg-[#eee9de]">
              <a href={service.href} className="block" aria-label={`Enquire about ${service.title}`}>
                <div className="relative aspect-[4/3] overflow-hidden bg-moss lg:aspect-[4/5]">
                  <Image
                    src={service.image}
                    alt={`${service.title} service example`}
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.055] group-hover:saturate-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/78 via-transparent to-charcoal/15" />
                  <span className="display absolute right-5 top-3 text-7xl italic text-offwhite/70">{service.number}</span>
                  <div className="absolute inset-x-5 bottom-5 text-offwhite sm:inset-x-6 sm:bottom-6">
                    <p className="route-kicker text-lime">Garden design service</p>
                    <h3 className="display mt-4 text-5xl sm:text-6xl">{service.title}</h3>
                    <p className="display mt-3 text-2xl italic text-offwhite/68">{service.subtitle}</p>
                  </div>
                </div>
              </a>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-sm leading-7 text-charcoal/64">{service.description}</p>
                <ul className="mt-7 space-y-3 border-t border-charcoal/18 pt-6">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-xs text-charcoal/68">
                      <Check size={13} className="text-moss" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={service.href}
                  className="route-kicker mt-8 flex min-h-12 items-center justify-between border-t border-charcoal/25 pt-5 text-moss"
                >
                  Discuss this service
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-moss text-offwhite transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid border-y border-charcoal/22 sm:grid-cols-2 lg:grid-cols-4">
          {site.services.assurance.map((item, index) => (
            <div key={item} className="flex min-h-20 items-center gap-4 border-b border-charcoal/18 px-5 sm:border-r lg:border-b-0 last:border-r-0">
              <span className="display text-2xl italic text-moss">0{index + 1}</span>
              <span className="route-kicker text-[0.55rem] text-charcoal/62">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
