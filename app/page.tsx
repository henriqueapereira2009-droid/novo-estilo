import { About } from "@/components/about";
import { AmenitiesPayments } from "@/components/amenities-payments";
import { Contact } from "@/components/contact";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Plans } from "@/components/plans";
import { Professional } from "@/components/professional";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="conteudo" className="flex-1">
        <Hero />
        <Services />
        <Professional />
        <Plans />
        <Gallery />
        <About />
        <AmenitiesPayments />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
