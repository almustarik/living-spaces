"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap, EASE } from "@/lib/gsap";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Parallax drift of the inner image while scrolling past, in percent. */
  parallax?: number;
}

/**
 * Clip-path curtain reveal with a slow settle-zoom, plus optional
 * scroll parallax on the inner image. Used across the garden showcase.
 */
export function ImageReveal({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
  parallax = 8,
}: ImageRevealProps) {
  const scope = useGSAPContext<HTMLDivElement>(({ reduced }) => {
    const frame = scope.current;
    if (!frame || reduced) return;
    const img = frame.querySelector("img");

    gsap.fromTo(
      frame,
      { clipPath: "inset(12% 6% 12% 6%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.4,
        ease: EASE.inOut,
        scrollTrigger: { trigger: frame, start: "top 80%" },
      }
    );
    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.15, yPercent: -parallax / 2 },
        {
          scale: 1.02,
          yPercent: parallax / 2,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  });

  return (
    <div ref={scope} className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
