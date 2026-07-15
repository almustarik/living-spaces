import type { Site } from "@/types/content";

export function Footer({ site }: { site: Site }) {
  return (
    <footer
      id="credits"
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

        <details className="mt-5 border-t border-offwhite/10 pt-5 text-xs text-offwhite/55">
          <summary className="label w-fit cursor-pointer !text-[0.52rem] transition-colors hover:text-lime">
            Photography credits
          </summary>
          <p className="mt-4 max-w-4xl leading-relaxed">
            Real photography by Eric Nixon, Valeria Drozdova, Maria Orlova,
            Anna Shakhrai, Aniket Suryawanshi, Ksenia Chernaya, technobulka,
            Charlotte May, Taryn Elliott and PAKKONTRACK,
            William Gan, Connor Scott McManus, Aykut Koyuncu, Sanjukta, cottonbro studio, Duong Nhan,
            Felipe Helfstein, Wendy Wei, Plantpool images and Lisa via{" "}
            <a
              href="https://www.pexels.com/license/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Pexels
            </a>
            .
          </p>
        </details>
      </div>
    </footer>
  );
}
