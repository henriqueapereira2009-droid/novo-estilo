import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { MediaPlaceholder } from "@/components/media-placeholder";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { about, images } from "@/lib/site";

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative scroll-mt-20 py-24 md:py-32 lg:py-40"
    >
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            index="05"
            label="Sobre a barbearia"
            title={
              <span id="sobre-title">
                Novo Estilo,{" "}
                <em className="font-normal italic">em Araraquara.</em>
              </span>
            }
          />

          <Reveal delay={120}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/70">
              {about.text}
            </p>

            <a
              href="#contato"
              className="group mt-9 inline-flex items-center gap-2.5 border-b border-white/25 pb-1.5 text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase transition-colors duration-300 hover:border-white hover:text-white"
            >
              Ver localização e contato
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden
              />
            </a>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6" delay={160}>
          {images.about ? (
            <div className="grain relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-surface-2">
              <Image
                src={images.about}
                alt={about.imageAlt}
                fill
                sizes="(min-width: 1024px) 48vw, 92vw"
                className="object-cover grayscale-[0.25] contrast-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"
              />
            </div>
          ) : (
            <MediaPlaceholder
              aspect="aspect-[4/3]"
              label={about.imagePlaceholderLabel}
              note="Ambiente da barbearia"
            />
          )}
        </Reveal>
      </div>
    </section>
  );
}
