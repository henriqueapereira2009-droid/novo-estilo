"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { MediaPlaceholder } from "@/components/media-placeholder";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { gallery, type GalleryItem } from "@/lib/site";

type MediaItem = Extract<GalleryItem, { type: "image" } | { type: "video" }>;

const mediaItems: MediaItem[] = gallery.filter(
  (item): item is MediaItem => item.type !== "placeholder",
);

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null;

  const openItem = useCallback((item: MediaItem) => {
    const index = mediaItems.indexOf(item);
    if (index >= 0) setActiveIndex(index);
  }, []);

  const close = useCallback(() => setActiveIndex(null), []);

  const step = useCallback((delta: number) => {
    setActiveIndex((current) => {
      if (current === null || mediaItems.length === 0) return current;
      return (current + delta + mediaItems.length) % mediaItems.length;
    });
  }, []);

  /* Visualizador ampliado: trava a rolagem, navega pelo teclado e devolve o foco */
  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? current : (current + 1) % mediaItems.length,
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? current
            : (current - 1 + mediaItems.length) % mediaItems.length,
        );
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  const active = activeIndex !== null ? mediaItems[activeIndex] : null;
  const hasMultiple = mediaItems.length > 1;

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="relative scroll-mt-20 border-y border-white/[0.06] bg-surface/40 py-24 md:py-32 lg:py-40"
    >
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="04"
            label="Galeria"
            title={
              <span id="galeria-title">
                Feito na <em className="font-normal italic">cadeira.</em>
              </span>
            }
          />
          <Reveal className="lg:col-span-5" delay={120}>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted lg:ml-auto lg:text-right">
              Registros reais da Novo Estilo Barbearia. Selecione uma imagem
              para ampliar.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20" delay={80}>
          <div className="columns-2 gap-3 md:gap-4 lg:columns-3">
            {gallery.map((item, index) => {
              if (item.type === "placeholder") {
                return (
                  <div key={`placeholder-${index}`} className="mb-3 break-inside-avoid md:mb-4">
                    <MediaPlaceholder
                      label={item.label}
                      aspect={item.aspect}
                      note="Foto em breve"
                    />
                  </div>
                );
              }

              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => openItem(item)}
                  aria-label={
                    item.type === "image"
                      ? `Ampliar imagem: ${item.alt}`
                      : `Assistir vídeo: ${item.alt}`
                  }
                  className={`group relative mb-3 block w-full cursor-zoom-in overflow-hidden border border-white/[0.06] bg-surface-2 md:mb-4 ${item.aspect}`}
                >
                  {item.type === "image" ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
                      className="object-cover grayscale-[0.35] contrast-[1.04] transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                  ) : (
                    <>
                      <Image
                        src={item.poster}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm transition-transform duration-500 group-hover:scale-105">
                          <Play className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden />
                        </span>
                      </span>
                    </>
                  )}

                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent"
                  />

                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-3 right-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>

                  {item.caption ? (
                    <span className="pointer-events-none absolute bottom-3.5 left-4 text-[10px] font-medium tracking-[0.24em] text-white/85 uppercase">
                      {item.caption}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Visualizador ampliado */}
      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador da galeria"
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <span className="font-mono text-[11px] tracking-[0.2em] text-white/50">
              {String((activeIndex ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(mediaItems.length).padStart(2, "0")}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Fechar visualizador"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/10"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            {active.type === "image" ? (
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="92vw"
                className="h-auto max-h-[78vh] w-auto max-w-full object-contain"
              />
            ) : (
              <video
                key={active.src}
                src={active.src}
                poster={active.poster}
                controls
                autoPlay
                playsInline
                aria-label={active.alt}
                className="max-h-[78vh] max-w-full"
              />
            )}

            {hasMultiple ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Imagem anterior"
                  className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/10 sm:left-6 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Próxima imagem"
                  className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/10 sm:right-6 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </button>
              </>
            ) : null}
          </div>

          {active.caption ? (
            <p className="pb-6 text-center text-[11px] font-medium tracking-[0.24em] text-white/50 uppercase">
              {active.caption}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
