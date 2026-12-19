import { Check, Info } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppIcon } from "@/components/icons";
import { brl, plans, plansNote, whatsappLink, type Plan } from "@/lib/site";

function PlanColumn({ plan, index }: { plan: Plan; index: number }) {
  const featured = Boolean(plan.featured);

  return (
    <article
      className={`relative flex flex-col border-white/10 px-0 py-10 lg:px-8 xl:px-10 lg:py-12 ${
        index > 0 ? "border-t lg:border-t-0 lg:border-l" : ""
      } ${featured ? "lg:first:pl-0" : ""} ${
        featured
          ? "bg-gradient-to-b from-accent/[0.10] via-transparent to-transparent"
          : ""
      }`}
    >
      {featured ? (
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-accent/60 to-transparent lg:inset-y-0 lg:right-auto lg:h-auto lg:w-px lg:bg-gradient-to-b"
        />
      ) : null}

      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[11px] font-medium tracking-[0.26em] text-white/70 uppercase">
          {plan.name}
        </h3>
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/25">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <p className="mt-7 flex flex-nowrap items-baseline gap-2.5 whitespace-nowrap">
        <span className="font-display text-[clamp(2.6rem,3.9vw,3.7rem)] leading-none font-medium tracking-[-0.025em] text-white">
          {brl(plan.pricePerMonth)}
        </span>
        <span className="text-[10px] font-medium tracking-[0.22em] text-white/40 uppercase">
          / mês
        </span>
      </p>

      <p className="mt-5 text-sm text-white/80">
        <span className="font-medium text-white">{plan.visitsPerMonth}</span>{" "}
        {plan.visitsPerMonth === 1
          ? "atendimento por mês"
          : "atendimentos por mês"}
      </p>

      <div className="mt-8">
        <p className="text-[10px] font-medium tracking-[0.26em] text-white/40 uppercase">
          Válido para
        </p>
        <ul className="mt-4 space-y-2.5">
          {plan.services.map((service) => (
            <li
              key={service}
              className="flex items-center gap-3 text-[15px] text-white/80"
            >
              <Check
                className={`h-3.5 w-3.5 shrink-0 ${featured ? "text-accent" : "text-white/40"}`}
                strokeWidth={2}
                aria-hidden
              />
              {service}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-10">
        <a
          href={whatsappLink(
            `Olá! Gostaria de conhecer o ${plan.name} da Novo Estilo Barbearia.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Conhecer o ${plan.name} pelo WhatsApp`}
          className={
            featured
              ? "group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-[11px] font-medium tracking-[0.18em] text-white uppercase shadow-[0_12px_40px_-14px_rgba(44,91,255,0.7)] transition-all duration-300 hover:bg-accent-strong sm:w-auto"
              : "group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-white/20 px-6 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-all duration-300 hover:border-white/60 hover:bg-white/[0.04] sm:w-auto"
          }
        >
          Conhecer plano
          <WhatsAppIcon className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export function Plans() {
  return (
    <section
      id="pacotes"
      aria-labelledby="pacotes-title"
      className="relative scroll-mt-20 overflow-hidden py-24 md:py-32 lg:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="03"
            label="Pacotes e assinaturas"
            title={
              <span id="pacotes-title">
                Pacotes &amp;{" "}
                <em className="font-normal italic">assinaturas</em>
              </span>
            }
          />
          <Reveal className="lg:col-span-5" delay={120}>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted lg:ml-auto lg:text-right">
              Planos mensais para quem mantém o estilo em dia. Escolha a
              modalidade e fale com a barbearia para conhecer as condições.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20" delay={80}>
          <div className="grid border-t border-white/10 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <PlanColumn key={plan.id} plan={plan} index={index} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-8 flex max-w-2xl items-start gap-3 text-sm leading-relaxed text-muted">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              strokeWidth={1.6}
              aria-hidden
            />
            {plansNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
