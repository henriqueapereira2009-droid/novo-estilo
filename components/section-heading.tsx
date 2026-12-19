import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  /** Número da seção exibido antes do rótulo (ex.: "01"). */
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

/** Cabeçalho editorial reutilizável para as seções da página. */
export function SectionHeading({
  index,
  label,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      <p className="eyebrow flex items-center gap-4">
        <span className="h-px w-8 bg-accent" aria-hidden />
        <span className="text-white/70">{index}</span>
        <span className="text-white/25" aria-hidden>
          /
        </span>
        <span>{label}</span>
      </p>
      <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[0.95] font-medium tracking-[-0.02em] text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
