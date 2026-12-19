import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import {
  address,
  instagram,
  maps,
  whatsapp,
  whatsappLink,
} from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative scroll-mt-20 py-24 md:py-32 lg:py-40"
    >
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Informações */}
        <div className="lg:col-span-5">
          <SectionHeading
            index="06"
            label="Contato e localização"
            title={
              <span id="contato-title">
                Venha para a{" "}
                <em className="font-normal italic">cadeira.</em>
              </span>
            }
            description="Agende seu horário online ou fale diretamente com a barbearia. Estamos na Vila Xavier, em Araraquara."
          />

          <Reveal delay={120}>
            <ul className="mt-10 space-y-7 border-t border-line pt-9">
              <li className="flex gap-4">
                <MapPin
                  className="mt-1 h-[18px] w-[18px] shrink-0 text-accent"
                  strokeWidth={1.6}
                  aria-hidden
                />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.26em] text-white/40 uppercase">
                    Endereço
                  </p>
                  <address className="mt-2 text-[15px] leading-relaxed text-white/80 not-italic">
                    {address.street}
                    <br />
                    {address.district}
                    <br />
                    {address.city} — {address.state}, {address.postalCode}
                  </address>
                </div>
              </li>

              <li className="flex gap-4">
                <WhatsAppIcon className="mt-1 h-[18px] w-[18px] shrink-0 text-accent" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.26em] text-white/40 uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[15px] text-white/80 transition-colors duration-300 hover:text-white"
                  >
                    {whatsapp.display}
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <InstagramIcon className="mt-1 h-[18px] w-[18px] shrink-0 text-accent" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.26em] text-white/40 uppercase">
                    Instagram
                  </p>
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[15px] text-white/80 transition-colors duration-300 hover:text-white"
                  >
                    {instagram.handle}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-[11px] font-medium tracking-[0.18em] text-white uppercase shadow-[0_12px_40px_-14px_rgba(44,91,255,0.7)] transition-all duration-300 hover:bg-accent-strong hover:shadow-[0_16px_46px_-12px_rgba(44,91,255,0.85)]"
              >
                <Navigation className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                Como chegar
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                  aria-hidden
                />
              </a>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-all duration-300 hover:border-white/60 hover:bg-white/[0.04]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Conversar no WhatsApp
              </a>
            </div>

            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-white/50 uppercase transition-colors duration-300 hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              Seguir no Instagram
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />
            </a>
          </Reveal>
        </div>

        {/* Mapa */}
        <Reveal className="lg:col-span-7" delay={160}>
          <div className="relative h-[380px] w-full overflow-hidden border border-white/10 bg-surface-2 sm:h-[460px] lg:h-full lg:min-h-[560px]">
            {/* Camada de apoio exibida enquanto o mapa carrega */}
            <div aria-hidden className="absolute inset-0">
              <div className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(135deg,rgba(255,255,255,0.045)_0px,rgba(255,255,255,0.045)_1px,transparent_1px,transparent_16px)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(44,91,255,0.14),transparent_65%)]" />
            </div>

            <iframe
              src={maps.embed}
              title={`Mapa — ${address.full}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale contrast-[1.05] transition-[filter] duration-700 hover:grayscale-0"
            />

            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/70 to-transparent" />

            <div className="pointer-events-none absolute bottom-4 left-4 max-w-[calc(100%-2rem)] border border-white/10 bg-background/85 px-4 py-3 backdrop-blur-md sm:bottom-5 sm:left-5">
              <p className="text-[10px] font-medium tracking-[0.26em] text-accent uppercase">
                Novo Estilo Barbearia
              </p>
              <p className="mt-1 text-[13px] text-white/70">
                Vila Xavier · Araraquara — SP
              </p>
              <a
                href={maps.search}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto mt-2.5 inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.2em] text-white/60 uppercase transition-colors duration-300 hover:text-white"
              >
                Abrir no Google Maps
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
