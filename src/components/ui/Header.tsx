"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { gsap, EASE } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeaderProps {
  brand: string;
  nav: { label: string; href: string }[];
  cta: string;
}

export function Header({ brand, nav, cta }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: an organic botanical bloom instead of a sliding drawer —
  // the panel opens as a growing leaf-shaped mask from the top right corner.
  useEffect(() => {
    const el = overlay.current;
    if (!el) return;
    if (open) {
      el.style.visibility = "visible";
      if (reduced) {
        gsap.set(el, { clipPath: "circle(150% at 88% 6%)", opacity: 1 });
        gsap.set(el.querySelectorAll("a"), { opacity: 1, y: 0 });
      } else {
        gsap.fromTo(
          el,
          { clipPath: "ellipse(8% 4% at 88% 6%)", opacity: 1 },
          { clipPath: "ellipse(160% 140% at 88% 6%)", duration: 0.9, ease: EASE.inOut }
        );
        gsap.fromTo(
          el.querySelectorAll("a"),
          { opacity: 0, y: 28, rotate: -2 },
          { opacity: 1, y: 0, rotate: 0, duration: 0.7, stagger: 0.07, delay: 0.25, ease: EASE.expo }
        );
      }
      document.body.style.overflow = "hidden";
    } else {
      const hide = () => {
        el.style.visibility = "hidden";
      };
      if (reduced) hide();
      else
        gsap.to(el, {
          clipPath: "ellipse(8% 4% at 88% 6%)",
          duration: 0.6,
          ease: EASE.inOut,
          onComplete: hide,
        });
      document.body.style.overflow = "";
    }
  }, [open, reduced]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[color:var(--page-bg)]/85 py-3 shadow-[0_1px_0_rgba(23,26,23,0.08)] backdrop-blur-md"
            : "bg-transparent py-6 mix-blend-difference"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="label !tracking-[0.2em] text-sm font-semibold">
            {brand}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link label !text-[0.625rem]">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="mailto:studio@mossandmortar.com?subject=Book%20a%20Site%20Visit"
              className="label hidden rounded-full border border-current px-5 py-2.5 !text-[0.625rem] transition-colors duration-300 hover:bg-moss hover:text-offwhite md:inline-block"
            >
              {cta}
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={cn(
                  "h-px w-6 bg-current transition-transform duration-300",
                  open && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-px w-6 bg-current transition-transform duration-300",
                  open && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* mobile overlay */}
      <div
        ref={overlay}
        id="mobile-menu"
        className="invisible fixed inset-0 z-40 bg-moss text-offwhite md:hidden"
        style={{ clipPath: "ellipse(8% 4% at 88% 6%)" }}
      >
        <div className="flex h-full flex-col justify-center gap-2 px-8">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="display py-2 text-5xl text-offwhite"
            >
              <span className="label mr-4 align-middle !text-[0.6rem] opacity-50">
                0{i + 1}
              </span>
              {item.label}
            </Link>
          ))}
          <Link
            href="mailto:studio@mossandmortar.com?subject=Book%20a%20Site%20Visit"
            onClick={close}
            className="label mt-8 inline-block w-fit rounded-full border border-offwhite/50 px-6 py-3"
          >
            {cta}
          </Link>
        </div>
      </div>
    </>
  );
}
