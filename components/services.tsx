import { ArrowUpRight, Clock } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppIcon } from "@/components/icons";
import {
  booking,
  bookingUrl,
  brl,
  combos,
  product,
  services,
  whatsappLink,
  type Service,
} from "@/lib/site";

function ServiceRow({ service, index }: { service: Service; index: number }) {
  return (
    <li className="group grid grid-cols-12 items-center gap-x-4 gap-y-3 border-b border-line py-6 transition-colors duration-300 hover:bg-white/[0.02] md:py-7">
      <span className="hidden font-mono text-[11px] text-white/30 md:col-span-1 md:block">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="col-span-9 md:col-span-5">
        <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.35rem)] leading-none font-medium tracking-[-0.01em] text-white transition-transform duration-500 ease-out group-hover:translate-x-1.5">
          {service.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {service.description}
        </p>
      </div>

      <div className="col-span-3 flex items-center justify-end gap-1.5 text-[10px] font-medium tracking-[0.16em] text-white/45 uppercase md:col-span-2 md:justify-start md:gap-2 md:text-[11px]">
        <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
        <span>
          {service.durationMinutes}
          <span className="md:hidden"> min</span>
          <span className="hidden md:inline"> minutos</span>
        </span>
      </div>

      <div className="col-span-6 md:col-span-2">
        <span className="font-display text-[1.6rem] leading-none font-medium tracking-[-0.01em] text-white md:text-[1.75rem]">
          {brl(service.price)}
        </span>
      </div>

      <div className="col-span-6 flex justify-end md:col-span-2">
        <a
          href={bookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Agendar ${service.name} (${brl(service.price)})`}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 py-2 pr-3 pl-4 text-[10px] font-medium tracking-[0.18em] text-white/80 uppercase transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
        >
          Agendar
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />
        </a>
      </div>
    </li>
  );
}

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="relative scroll-mt-20 py-24 md:py-32 lg:py-40"
    >
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="01"
            label="Serviços"
            title={
              <span id="servicos-title">
                O essencial,{" "}
                <em className="font-normal text-white/90 italic">bem feito.</em>
              </span>
            }
          />
          <Reveal className="lg:col-span-5" delay={120}>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted lg:ml-auto lg:text-right">
              Serviços e valores atuais da Novo Estilo Barbearia. O agendamento
              é feito online, pelo {booking.provider}.
            </p>
          </Reveal>
        </div>

        {/* Serviços individuais — lista editorial */}
        <Reveal className="mt-14 md:mt-20" delay={80}>
          <ul className="border-t border-line">
            {services.map((service, index) => (
              <ServiceRow key={service.id} service={service} index={index} />
            ))}
          </ul>
        </Reveal>

        {/* Combos — apresentação diferenciada */}
        <Reveal className="mt-14 md:mt-24" delay={60}>
          <div className="relative overflow-hidden border border-white/10 bg-surface">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-accent/50 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-accent/15 blur-[110px]"
            />

            <div className="relative p-6 sm:p-9 md:p-12 lg:p-14">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow flex items-center gap-3 text-white/70">
                    <span className="h-px w-6 bg-accent" aria-hidden />
                    Combos
                  </p>
                  <h3 className="mt-4 max-w-md font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1] font-medium tracking-[-0.015em] text-white">
                    Mais de um cuidado, em um só atendimento.
                  </h3>
                </div>
                <p className="max-w-[200px] text-[13px] leading-relaxed text-white/40">
                  Duração e valor já combinados para cada sequência.
                </p>
              </div>

              <div className="mt-10 grid gap-0 md:mt-12 md:grid-cols-3">
                {combos.map((combo, index) => (
                  <article
                    key={combo.id}
                    className="border-t border-white/10 py-8 first:border-t-0 first:pt-0 md:border-t-0 md:border-l md:border-white/10 md:px-8 md:py-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
                  >
                    <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                      Combo {String(index + 1).padStart(2, "0")}
                    </p>
                    <h4 className="mt-5 font-display text-[clamp(1.8rem,2.5vw,2.35rem)] leading-[1.02] font-medium tracking-[-0.015em] text-white md:min-h-[2.06em]">
                      {combo.name}
                    </h4>
                    <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-muted">
                      {combo.description}
                    </p>

                    <div className="mt-7 flex items-end justify-between gap-4 md:flex-col md:items-start md:gap-5">
                      <div>
                        <span className="font-display text-[2.4rem] leading-none font-medium tracking-[-0.02em] text-white">
                          {brl(combo.price)}
                        </span>
                        <span className="mt-2 flex items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] text-white/40 uppercase">
                          <Clock
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                          {combo.durationMinutes} minutos
                        </span>
                      </div>

                      <a
                        href={bookingUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Agendar combo ${combo.name} (${brl(combo.price)})`}
                        className="group inline-flex items-center gap-2 border-b border-accent/70 pb-1 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-colors duration-300 hover:border-white"
                      >
                        Agendar
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.8}
                          aria-hidden
                        />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Produto — faixa discreta, separada dos serviços */}
        <Reveal className="mt-12 md:mt-16" delay={60}>
          <div className="grid items-center gap-6 border-y border-line py-8 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-6 bg-white/30" aria-hidden />
                Produto
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.7rem,2.4vw,2.2rem)] leading-none font-medium tracking-[-0.01em] text-white">
                {product.name}
              </h3>
            </div>

            <div className="md:col-span-5">
              <p className="text-[15px] text-white/75">{product.description}</p>
              <p className="mt-1.5 text-[13px] text-white/40">{product.note}</p>
            </div>

            <div className="flex items-center justify-between gap-6 md:col-span-3 md:justify-end md:gap-8">
              <span className="font-display text-[1.75rem] leading-none font-medium tracking-[-0.01em] text-white">
                {brl(product.price)}
              </span>
              <a
                href={whatsappLink(product.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 py-2 pr-4 pl-3.5 text-[10px] font-medium tracking-[0.18em] text-white/80 uppercase transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Consultar
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
