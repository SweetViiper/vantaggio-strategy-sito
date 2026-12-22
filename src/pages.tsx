import type { ReactElement } from "react";

import { FunnelCalculator, FunnelCta, FunnelEngines, FunnelHero, FunnelStages } from "./components/funnel";
import { Faq, Fit, Method, Results, Services } from "./components/home";
import { Journey } from "./components/journey";
import { Contact, SiteFooter, SiteNav, WhatsAppFloat } from "./components/site";
import { chapters } from "./scenes";

function Home() {
  return (
    <div className="vg-site">
      <SiteNav home />
      <main>
        <Journey chapters={chapters} />
        <Results />
        <FunnelHero embedded />
        <FunnelStages home />
        <FunnelEngines home />
        <FunnelCalculator home />
        <Services />
        <Fit />
        <Method />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}

function FunnelPage() {
  return (
    <div className="vg-site">
      <SiteNav solid />
      <main>
        <FunnelHero />
        <FunnelStages />
        <FunnelEngines />
        <FunnelCalculator />
        <FunnelCta />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}

export interface Page {
  path: string;
  title: string;
  description: string;
  element: () => ReactElement;
}

export const pages: Page[] = [
  {
    path: "/",
    title: "Vantaggio Strategy · Ti portiamo clienti, non like",
    description:
      "Per aziende di servizi che vendono contratti da alcune migliaia di euro: contenuti, pubblicità e follow-up per trovare clienti. Prenota la consulenza gratuita.",
    element: Home,
  },
  {
    path: "/funnel",
    title: "Il funnel · Vantaggio Strategy",
    description:
      "Il marketing è una scatola: metti soldi ed escono moltiplicati, se è fatto bene. Ecco il funnel che costruiamo per i nostri clienti, con video organici e advertising.",
    element: FunnelPage,
  },
];

export function pageFor(pathname: string): Page {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pages.find((page) => page.path === path) ?? pages[0];
}
