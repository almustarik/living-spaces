"use client";

import type { Site } from "@/types/content";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap } from "@/lib/gsap";

/**
 * Editorial manifesto — each line brightens as it crosses the reading zone,
 * and the load-bearing words turn green, the first color shift of the story.
 */
export function ManifestoSection({ site }: { site: Site }) {
  const scope = useGSAPContext<HTMLElement>(({ reduced }) => {
    if (reduced) {
      gsap.set(".mani-line", { opacity: 1 });
      gsap.set(".mani-accent", { color: "var(--leaf)" });
      return;
    }

    gsap.utils.toArray<HTMLElement>(".mani-line").forEach((line) => {
      gsap.fromTo(
        line,
        { opacity: 0.14, y: 30 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: line,
            start: "top 88%",
            end: "top 45%",
            scrub: true,
          },
        }
      );
      const accents = line.querySelectorAll(".mani-accent");
      if (accents.length) {
        gsap.to(accents, {
          color: "var(--leaf)",
          ease: "none",
          scrollTrigger: {
            trigger: line,
            start: "top 60%",
            end: "top 35%",
            scrub: true,
          },
        });
      }
    });

    // a soft plant shadow drifting behind the words
    gsap.to(".mani-shadow", {
      xPercent: -8,
      rotate: -3,
      ease: "none",
      scrollTrigger: {
        trigger: scope.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.fromTo(
      ".mani-support",
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".mani-support", start: "top 85%" },
      }
    );
  });

  return (
    <section
      ref={scope}
      id="manifesto"
      data-bg="#cec5b2"
      data-fg="#171a17"
      className="relative overflow-hidden px-6 py-32 sm:py-44 lg:px-10"
      aria-label="Manifesto"
    >
      <div
        aria-hidden="true"
        className="mani-shadow absolute right-[-10%] top-[10%] h-[80%] w-[60%] opacity-15 mix-blend-multiply"
        style={{
          backgroundImage: "url(/images/textures/leaf-shadow.svg)",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <h2 className="display text-[9.5vw] leading-[1.02] sm:text-[7vw] lg:text-[5.2vw]">
          {site.manifesto.lines.map((line, i) => (
            <span key={i} className="mani-line block">
              {line.text.split(" ").map((word, w) => (
                <span
                  key={w}
                  className={line.accents.includes(word) ? "mani-accent" : undefined}
                >
                  {word}{" "}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <p className="mani-support ml-auto mt-20 max-w-md text-base leading-relaxed opacity-80 sm:text-lg lg:mr-[8%]">
          {site.manifesto.supporting}
        </p>
      </div>
    </section>
  );
}
