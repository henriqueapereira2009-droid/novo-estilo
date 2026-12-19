import {
  Banknote,
  CircleParking,
  CreditCard,
  QrCode,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import {
  amenities,
  paymentNote,
  payments,
} from "@/lib/site";

const amenityIcons: Record<(typeof amenities)[number]["id"], LucideIcon> = {
  wifi: Wifi,
  parking: CircleParking,
};

const paymentIcons: Record<(typeof payments)[number]["id"], LucideIcon> = {
  cash: Banknote,
  card: CreditCard,
  pix: QrCode,
};

export function AmenitiesPayments() {
  return (
    <section
      aria-label="Comodidades e formas de pagamento"
      className="border-y border-white/[0.06] bg-surface/50"
    >
      <Reveal className="wrap grid gap-10 py-12 md:grid-cols-12 md:gap-8 md:py-14">
        {/* Comodidades */}
        <div className="md:col-span-6 lg:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Comodidades
          </p>
          <ul className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-4">
            {amenities.map((item) => {
              const Icon = amenityIcons[item.id];
              return (
                <li
                  key={item.id}
                  className="flex items-center gap-3.5 text-[15px] text-white/80"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/70">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                  </span>
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Formas de pagamento */}
        <div className="md:col-span-6 md:border-l md:border-white/10 md:pl-8 lg:col-span-5 lg:pl-10">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Pagamento
          </p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {payments.map((item) => {
              const Icon = paymentIcons[item.id];
              return (
                <li
                  key={item.id}
                  className="flex items-center gap-2.5 text-[15px] text-white/80"
                >
                  <Icon
                    className="h-[18px] w-[18px] shrink-0 text-white/50"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  {item.label}
                </li>
              );
            })}
          </ul>
          <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-white/45">
            {paymentNote}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
