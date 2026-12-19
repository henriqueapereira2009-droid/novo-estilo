import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { bookingUrl, images, professional, whatsappLink } from "@/lib/site";

export function Professional() {
  return (
    <section
      id="profissional"
      aria-labelledby="profissional-title"
      className="relative scroll-mt-20 overflow-hidden border-y border-white/[0.06] bg-surface/60 py-24 md:py-32 lg:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-[-10%] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Retrato */}
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[420px] lg:mx-0">
            <div
              aria-hidden
              className="absolute -inset-3 border border-white/[0.07] sm:-inset-4"
            />
            <span
              aria-hidden
              className="absolute -top-1 -left-1 z-10 h-16 w-px bg-accent sm:-top-2 sm:-left-2"
            />

            <div className="grain relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
              <Image
                src={images.professional}
                alt={professional.imageAlt}
                fill
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 420px, 90vw"
                className="scale-[1.24] object-cover object-[56%_26%] grayscale contrast-[1.06] brightness-[.96] transition-transform duration-[1400ms] ease-out hover:scale-[1.3]"
              />
              <div className="absolute inset-0 bg-accent/25 mix-blend-soft-light" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5 sm:p-6">
                <span className="text-[10px] font-medium tracking-[0.26em] text-white/60 uppercase">
                  {professional.name} · Novo Estilo
                </span>
                <span className="h-px w-8 bg-accent" aria-hidden />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Apresentação */}
        <div className="lg:col-span-7">
          <SectionHeading
            index="02"
            label="Profissional"
            title={
              <span
                id="profissional-title"
                className="block font-display text-[clamp(4rem,9vw,7.5rem)] leading-[0.85] italic"
              >
                {professional.name}
              </span>
            }
          />

          <Reveal delay={120}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
              {professional.bio}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <a
                href={bookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent px-8 text-xs font-medium tracking-[0.18em] text-white uppercase shadow-[0_14px_44px_-14px_rgba(44,91,255,0.8)] transition-all duration-300 hover:bg-accent-strong hover:shadow-[0_18px_50px_-12px_rgba(44,91,255,0.9)]"
              >
                Agendar com {professional.name}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden
                />
              </a>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-medium tracking-[0.2em] text-white/65 uppercase underline decoration-white/25 underline-offset-8 transition-colors duration-300 hover:text-white hover:decoration-white"
              >
                Falar no WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
