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
      gsap.set(".ba-divider", { opacity: 0 });
      return;
    }
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: scope.current,
        start: "top 75%",
        end: "center 40%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    timeline.fromTo(
      ".ba-after",
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        ease: "none",
      },
      0
    ).fromTo(
      ".ba-divider",
      { x: 0 },
      { x: () => scope.current?.clientWidth ?? 0, ease: "none" },
      0
    );
  });

  return (
    <div ref={scope} className={cn("relative overflow-hidden", className)}>
      <Image src={beforeSrc} alt="" fill sizes="100vw" className="object-cover" />
      <div className="ba-after absolute inset-0">
        <Image src={afterSrc} alt={alt} fill sizes="100vw" className="object-cover" />
      </div>
      <div className="ba-divider absolute inset-y-0 left-0 z-10 w-px bg-offwhite/80 shadow-[0_0_22px_rgba(241,239,231,0.8)]" />
      <span className="label absolute bottom-6 left-6 z-10 rounded-full bg-charcoal/55 px-4 py-2 !text-[0.52rem] text-offwhite backdrop-blur-md">
        CONCRETE
      </span>
      <span className="label absolute bottom-6 right-6 z-10 rounded-full bg-offwhite/85 px-4 py-2 !text-[0.52rem] text-charcoal backdrop-blur-md">
        ALIVE
      </span>
    </div>
  );
}
