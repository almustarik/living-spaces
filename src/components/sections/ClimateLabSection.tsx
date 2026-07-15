"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CSSProperties } from "react";
import type { Site } from "@/types/content";

export function ClimateLabSection({ site }: { site: Site }) {
  const [active, setActive] = useState(2);
  const scene = site.climateLab.scenes[active];

  const sceneStyle = {
    "--climate-brightness": scene.brightness,
    "--climate-saturation": scene.saturation,
    "--climate-warmth": scene.warmth,
    "--climate-overlay": scene.overlayOpacity,
    "--climate-sun-x": scene.sunX,
    "--climate-sun-y": scene.sunY,
    "--climate-wind-speed": `${scene.windDuration}s`,
  } as CSSProperties;

  return (
    <section
      id="climate"
      data-bg="#20271e"
      data-fg="#f1efe7"
      className="relative overflow-hidden bg-[#20271e] px-4 py-24 text-offwhite sm:px-8 sm:py-32 lg:px-10 lg:py-40"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] editorial-grid" />

      <div className="relative mx-auto max-w-[1500px]">
        <header className="grid gap-8 border-t border-offwhite/25 pt-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="route-kicker text-lime">{site.climateLab.label}</p>
            <h2 className="display mt-7 max-w-5xl text-[clamp(3.6rem,8.2vw,9rem)] leading-[0.79]">
              THE ROOF IS A<br />
              <em className="text-lime">MOVING CLIMATE.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-offwhite/62 lg:col-span-3 lg:col-start-10 lg:pb-2">
            {site.climateLab.supporting}
          </p>
        </header>

        <div
          className="climate-stage mt-16 grid overflow-hidden border border-offwhite/22 bg-charcoal lg:grid-cols-[minmax(0,1fr)_23rem]"
          style={sceneStyle}
        >
          <div className="relative min-h-[62svh] overflow-hidden lg:min-h-[720px]">
            <Image
              src={site.climateLab.image}
              alt="A planted Dhaka rooftop observed as light changes through the day"
              fill
              sizes="(min-width: 1024px) 72vw, 100vw"
              priority={false}
              className="climate-image object-cover object-center"
            />
            <div className="climate-tint absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/72 via-transparent to-charcoal/22" />

            <div className="climate-sun" aria-hidden="true">
              <span />
            </div>
            <div className="climate-wind" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, index) => (
                <i key={index} style={{ "--wind-index": index } as CSSProperties} />
              ))}
            </div>

            <div className="absolute inset-x-5 top-5 z-10 flex items-start justify-between sm:inset-x-8 sm:top-8">
              <div>
                <p className="route-kicker text-offwhite/55">Dhanmondi / Roof 08</p>
                <p className="route-kicker mt-2 text-lime">Observed study · Summer</p>
              </div>
              <div className="climate-live flex items-center gap-2 rounded-full border border-offwhite/30 bg-charcoal/30 px-3 py-2 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                <span className="route-kicker text-[0.52rem]">Site reading</span>
              </div>
            </div>

            <div className="absolute inset-x-5 bottom-6 z-10 sm:inset-x-8 sm:bottom-8">
              <p className="display text-[clamp(4.8rem,13vw,11rem)] leading-[0.72] tabular-nums drop-shadow-[0_5px_35px_rgba(0,0,0,.4)]">
                {scene.time}
              </p>
              <div className="mt-5 flex items-end justify-between gap-6 border-t border-offwhite/35 pt-4">
                <p className="display text-3xl italic sm:text-4xl">{scene.label}</p>
                <p className="hidden max-w-xs text-right text-xs leading-5 text-offwhite/70 sm:block">{scene.note}</p>
              </div>
            </div>
          </div>

          <aside className="flex min-h-[540px] flex-col border-t border-offwhite/22 bg-[#151b15] p-6 sm:p-8 lg:min-h-0 lg:border-l lg:border-t-0">
            <div aria-live="polite" aria-atomic="true">
              <div className="flex items-baseline justify-between border-b border-offwhite/18 pb-7">
                <p className="route-kicker text-offwhite/45">Air / shade</p>
                <p className="display text-7xl tabular-nums text-lime">{scene.temperature}</p>
              </div>

              <dl className="divide-y divide-offwhite/14">
                <div className="grid grid-cols-[5rem_1fr] gap-5 py-6">
                  <dt className="route-kicker text-offwhite/38">Sun</dt>
                  <dd className="display text-2xl italic">{scene.sun}</dd>
                </div>
                <div className="grid grid-cols-[5rem_1fr] gap-5 py-6">
                  <dt className="route-kicker text-offwhite/38">Wind</dt>
                  <dd className="display text-2xl italic">{scene.wind}</dd>
                </div>
              </dl>

              <div className="border-t border-offwhite/18 pt-6">
                <p className="route-kicker text-offwhite/38">Plant palette / now</p>
                <div className="mt-5 flex flex-col">
                  {scene.plants.map((plant) => (
                    <Link
                      key={plant.slug}
                      href={`/plants/${plant.slug}`}
                      className="group flex items-center justify-between border-b border-offwhite/14 py-3 text-sm transition-colors hover:text-lime"
                    >
                      <span>{plant.name}</span>
                      <span className="font-display text-xl italic text-offwhite/30 transition-transform group-hover:translate-x-1 group-hover:text-lime">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-auto pt-10 text-[0.65rem] leading-5 text-offwhite/35">
              A design study, not a live weather feed. Readings describe how this roof behaves across a typical summer day.
            </p>
          </aside>
        </div>

        <div className="mt-8">
          <label htmlFor="climate-time" className="sr-only">Change the time of day</label>
          <input
            id="climate-time"
            className="climate-range"
            type="range"
            min="0"
            max={site.climateLab.scenes.length - 1}
            step="1"
            value={active}
            onChange={(event) => setActive(Number(event.target.value))}
          />
          <div className="mt-5 grid grid-cols-5 gap-2">
            {site.climateLab.scenes.map((item, index) => (
              <button
                key={item.time}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`group border-t pt-3 text-left transition-colors ${
                  active === index ? "border-lime text-lime" : "border-offwhite/20 text-offwhite/42 hover:border-offwhite/60 hover:text-offwhite"
                }`}
              >
                <span className="display block text-xl tabular-nums sm:text-2xl">{item.time}</span>
                <span className="route-kicker mt-2 hidden text-[0.5rem] sm:block">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
