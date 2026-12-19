"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  bookingUrl,
  images,
  nav,
  site,
  whatsapp,
  whatsappLink,
} from "@/lib/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Cabeçalho acompanha a rolagem de forma discreta */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Menu mobile: trava a rolagem, fecha com Esc e devolve o foco */
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const firstLink = panel?.querySelector<HTMLElement>("a[href], button");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const mq = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const closeMenu = useCallback(() => setOpen(false), []);

  /**
   * Navegação do menu mobile: fecha o painel (liberando a rolagem do body)
   * antes de rolar suavemente até a seção escolhida.
   */
  const goToSection = useCallback((href: string) => {
    setOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(href);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }, 90);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-white/[0.07] bg-[#06070a]/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <a
          href="#inicio"
          onClick={(event) => {
            if (open) {
              event.preventDefault();
              goToSection("#inicio");
            }
          }}
          className="relative z-50 flex shrink-0 items-center"
          aria-label={`${site.name} — início`}
        >
          <Image
            src={images.logo}
            alt=""
            width={172}
            height={144}
            loading="eager"
            className="h-14 w-auto"
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex xl:gap-10"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-[12px] font-medium uppercase tracking-[0.18em] text-white/70 transition-colors duration-300 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="relative z-50 flex items-center gap-2 sm:gap-3">
          <a
            href={bookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-[11px] font-medium uppercase tracking-[0.18em] text-white shadow-[0_10px_30px_-12px_rgba(44,91,255,0.8)] transition-colors duration-300 hover:bg-accent-strong sm:h-11 sm:px-6"
          >
            Agendar
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-300 hover:border-white/45 sm:h-11 sm:w-11 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="animate-menu-in fixed inset-0 z-40 flex h-[100dvh] flex-col overflow-y-auto bg-[#06070a]/[0.98] backdrop-blur-2xl lg:hidden"
        >
          <div className="wrap flex flex-1 flex-col pb-10 pt-28">
            <nav aria-label="Navegação mobile" className="flex flex-col">
              {nav.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    goToSection(item.href);
                  }}
                  className="menu-item group flex items-baseline justify-between gap-6 border-b border-white/[0.08] py-5"
                  style={{ animationDelay: `${90 + index * 60}ms` }}
                >
                  <span className="font-display text-[2.15rem] leading-none font-medium tracking-[-0.01em] text-white transition-transform duration-500 group-hover:translate-x-1.5 sm:text-[2.6rem]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div
              className="menu-item mt-auto pt-10"
              style={{ animationDelay: `${90 + nav.length * 60}ms` }}
            >
              <a
                href={bookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-accent text-xs font-medium uppercase tracking-[0.2em] text-white"
              >
                Agendar horário
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden />
              </a>

              <div className="mt-6 flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-white/45">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {whatsapp.display}
                </a>
                <span>Vila Xavier · Araraquara</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
