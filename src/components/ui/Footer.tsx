import type { Site } from "@/types/content";

export function Footer({ site }: { site: Site }) {
  return (
    <footer
      className="relative overflow-hidden bg-charcoal px-6 pb-10 pt-24 text-offwhite lg:px-10"
      data-bg="#171a17"
      data-fg="#f1efe7"
    >
      {/* oversized background word */}
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute -bottom-[0.22em] left-1/2 -translate-x-1/2 select-none text-[28vw] leading-none text-fern/10"
      >
        {site.footer.backgroundWord}
      </span>

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="label !tracking-[0.2em] text-sm font-semibold">{site.brand}</p>
            <p className="mt-3 max-w-xs text-sm text-offwhite/70">{site.footer.description}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-3">
            {site.footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link label w-fit !text-[0.625rem] text-offwhite/80"
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-24 flex flex-col gap-3 border-t border-offwhite/15 pt-6 text-xs text-offwhite/55 md:flex-row md:items-center md:justify-between">
          <p>{site.footer.closing}</p>
          <p>{site.footer.location}</p>
        </div>
      </div>
    </footer>
  );
}
