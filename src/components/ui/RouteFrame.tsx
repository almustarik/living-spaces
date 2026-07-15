import type { ReactNode } from "react";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { site } from "@/lib/content";

export function RouteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Header brand={site.brand} nav={site.nav} cta={site.cta} />
      {children}
      <Footer site={site} />
    </>
  );
}
