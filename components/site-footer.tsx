import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import {
  address,
  images,
  instagram,
  nav,
  payments,
  site,
  whatsapp,
  whatsappLink,
} from "@/lib/site";

const CURRENT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-[#040508]">
      <div className="wrap pt-16 pb-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Marca */}
          <div className="md:col-span-4">
            <a
              href="#inicio"
              className="inline-flex"
              aria-label={`${site.name} — voltar ao início`}
            >
              <Image
                src={images.logo}
                alt={site.name}
                width={172}
                height={144}
                className="h-20 w-auto"
              />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Corte, barba e cuidado masculino na Vila Xavier, em Araraquara.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Novo Estilo Barbearia"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/70 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Novo Estilo Barbearia"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/70 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <nav
            aria-label="Navegação do rodapé"
            className="md:col-span-2"
          >
            <p className="text-[10px] font-medium tracking-[0.26em] text-white/35 uppercase">
              Navegar
            </p>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div className="md:col-span-3">
            <p className="text-[10px] font-medium tracking-[0.26em] text-white/35 uppercase">
              Contato
            </p>
            <address className="mt-6 text-sm leading-relaxed text-white/60 not-italic">
              {address.street}
              <br />
              {address.district}
              <br />
              {address.city} — {address.state}
              <br />
              {address.postalCode}
            </address>
            <ul className="mt-5 space-y-2 text-sm">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 transition-colors duration-300 hover:text-white"
                >
                  WhatsApp {whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 transition-colors duration-300 hover:text-white"
                >
                  {instagram.handle}
                </a>
              </li>
            </ul>
          </div>

          {/* Pagamento */}
          <div className="md:col-span-3">
            <p className="text-[10px] font-medium tracking-[0.26em] text-white/35 uppercase">
              Formas de pagamento
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/60">
              {payments.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-white/35">
              Pagamento realizado na barbearia.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-6 text-[10px] font-medium tracking-[0.2em] text-white/35 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CURRENT_YEAR} {site.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <span>Araraquara — SP</span>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2 text-white/50 transition-colors duration-300 hover:text-white"
            >
              Voltar ao topo
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
