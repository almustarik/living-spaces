"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useGSAPContext } from "@/hooks/useGSAPContext";
import { gsap } from "@/lib/gsap";

interface BeforeAfterRevealProps {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  className?: string;
}

/**
 * Scroll-scrubbed before/after: the finished garden wipes across the empty
 * scene as the block travels through the viewport — no drag handle, the
 * scroll itself does the gardening.
 */
export function BeforeAfterReveal({
  beforeSrc,
  afterSrc,
  alt,
  className,
}: BeforeAfterRevealProps) {
  const scope = useGSAPContext<HTMLDivElement>(({ reduced }) => {
    if (reduced) {
      gsap.set(".ba-after", { clipPath: "inset(0 0% 0 0)" });
      return;
    }
    gsap.fromTo(
      ".ba-after",
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top 75%",
          end: "center 40%",
          scrub: true,
        },
      }
    );
  });

  return (
    <div ref={scope} className={cn("relative overflow-hidden", className)}>
      <Image src={beforeSrc} alt="" fill sizes="100vw" className="object-cover" />
      <div className="ba-after absolute inset-0">
        <Image src={afterSrc} alt={alt} fill sizes="100vw" className="object-cover" />
      </div>
    </div>
  );
}
