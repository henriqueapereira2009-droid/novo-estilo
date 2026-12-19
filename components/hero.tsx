import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { booking, bookingUrl, images } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] scroll-mt-0 flex-col justify-end overflow-hidden bg-background pt-28 lg:justify-center lg:pt-0"
    >
      {/* Fundo no mobile: fotografia real em tela cheia, tratada em preto e branco */}
      <div aria-hidden className="hero-veil grain absolute inset-0 lg:hidden">
        <Image
          src={images.heroPrimary}
          alt=""
          fill
          sizes="(min-width: 1024px) 1px, 100vw"
          preload
          fetchPriority="high"
          className="object-cover object-[50%_26%] grayscale contrast-[1.08] brightness-[.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(44,91,255,0.24),transparent_62%)]" />
      </div>

      {/* Composição no desktop: dois registros reais em diagonal, sobre preto */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block"
      >
        <div className="hero-veil grain absolute top-[10%] right-0 h-[80%] w-[62%] overflow-hidden xl:top-[8%] xl:h-[84%] xl:w-[58%]">
          <Image
            src={images.heroPrimary}
            alt=""
            fill
            sizes="(min-width: 1024px) 38vw, 50vw"
            preload
            fetchPriority="high"
            className="object-cover object-[50%_32%] grayscale contrast-[1.1] brightness-[.88]"
          />
          <div className="absolute inset-0 bg-accent/25 mix-blend-soft-light" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
          <div className="absolute inset-y-0 left-0 w-px bg-white/10" />
        </div>

        <div
          className="hero-veil grain absolute top-[15%] left-[3%] hidden h-[42%] w-[35%] overflow-hidden border border-white/10 xl:block"
          style={{ animationDelay: "180ms" }}
        >
          <Image
            src={images.heroSecondary}
            alt=""
            fill
            sizes="(min-width: 1024px) 21vw, 30vw"
            className="object-cover object-[50%_35%] grayscale contrast-[1.1] brightness-[.8]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-accent/30 mix-blend-soft-light" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>

        <div className="absolute top-[calc(15%+42%+16px)] left-[3%] hidden items-center gap-3 xl:flex">
          <span className="h-px w-6 bg-accent" />
          <span className="text-[10px] font-medium tracking-[0.26em] text-white/45 uppercase">
            Registros reais · Novo Estilo
          </span>
        </div>

        {/* Funde a composição fotográfica ao fundo preto */}
        <div className="absolute inset-y-0 left-0 w-[46%] bg-gradient-to-r from-background via-background/85 to-transparent xl:w-[56%]" />
      </div>

      {/* Conteúdo */}
      <div className="wrap relative z-10 pb-24 lg:pt-24 lg:pb-20">
        <div className="max-w-[720px]">
          <p
            className="hero-rise eyebrow flex items-center gap-4"
            style={{ animationDelay: "80ms" }}
          >
            <span className="h-px w-10 bg-accent" aria-hidden />
            Barbearia · Araraquara, SP
          </p>

          <h1
            id="hero-title"
            className="mt-7 font-display font-medium tracking-[-0.035em] text-white"
          >
            <span
              className="hero-rise block text-[clamp(4.4rem,14vw,11.5rem)] leading-[0.8]"
              style={{ animationDelay: "160ms" }}
            >
              Novo
            </span>
            <span
              className="hero-rise block pl-[0.03em] text-[clamp(4.4rem,14vw,11.5rem)] leading-[0.8] italic"
              style={{ animationDelay: "250ms" }}
            >
              Estilo
            </span>
            <span
              className="hero-rise mt-6 flex items-center gap-4 font-sans text-[clamp(0.78rem,1.4vw,1.1rem)] font-medium tracking-[0.46em] text-white/85 uppercase sm:gap-5"
              style={{ animationDelay: "340ms" }}
            >
              <span
                className="hidden h-px w-10 bg-white/30 sm:block"
                aria-hidden
              />
              Barbearia
            </span>
          </h1>

          <p
            className="hero-rise mt-8 max-w-md text-base leading-relaxed text-white/65 sm:text-lg"
            style={{ animationDelay: "430ms" }}
          >
            Corte, barba e cuidado masculino no coração de Araraquara. Escolha
            o serviço e agende o seu horário.
          </p>

          <div
            className="hero-rise mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8"
            style={{ animationDelay: "520ms" }}
          >
            <a
              href={bookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent px-8 text-xs font-medium tracking-[0.18em] text-white uppercase shadow-[0_14px_44px_-14px_rgba(44,91,255,0.8)] transition-all duration-300 hover:bg-accent-strong hover:shadow-[0_18px_50px_-12px_rgba(44,91,255,0.9)]"
            >
              Agendar horário
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </a>

            <a
              href="#servicos"
              className="group inline-flex items-center gap-2.5 text-[12px] font-medium tracking-[0.2em] text-white/75 uppercase transition-colors duration-300 hover:text-white"
            >
              Conhecer os serviços
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1"
                strokeWidth={1.5}
                aria-hidden
              />
            </a>
          </div>
        </div>
      </div>

      {/* Faixa inferior discreta */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-white/[0.07] md:block"
        aria-hidden
      >
        <div className="wrap flex items-center justify-between gap-6 py-4 text-[10px] font-medium tracking-[0.24em] text-white/40 uppercase">
          <span>Av. José de Alencar, 535 · Vila Xavier</span>
          <span className="hidden xl:inline">
            Corte · Barba · Sobrancelha · Pezinho · Limpeza de pele
          </span>
          <span>Agendamento online · {booking.provider}</span>
        </div>
      </div>
    </section>
  );
}
