import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  address,
  booking,
  combos,
  images,
  instagram,
  plans,
  services,
  site,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const shareTitle =
  "Novo Estilo Barbearia | Barbearia na Vila Xavier — Araraquara, SP";
const shareDescription =
  "Corte, barba, sobrancelha e limpeza de pele na Novo Estilo Barbearia, em Araraquara. Agende seu horário online.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: shareTitle,
    template: "%s | Novo Estilo Barbearia",
  },
  description: shareDescription,
  applicationName: site.name,
  keywords: [
    "Novo Estilo Barbearia",
    "barbearia em Araraquara",
    "barbearia Vila Xavier",
    "corte masculino Araraquara",
    "barba Araraquara",
    "sobrancelha Araraquara",
    "limpeza de pele Araraquara",
    "agendamento barbearia Araraquara",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: shareTitle,
    description: shareDescription,
    url: "/",
    images: [
      {
        url: images.heroPrimary,
        width: 688,
        height: 1152,
        alt: "Corte masculino feito na Novo Estilo Barbearia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [images.heroPrimary],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "geo.region": "BR-SP",
    "geo.placename": "Araraquara",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  colorScheme: "dark",
};

/** Dados estruturados básicos para busca e compartilhamento. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "@id": `${siteUrl}/#barbearia`,
  name: site.name,
  description: shareDescription,
  url: siteUrl,
  image: `${siteUrl}${images.heroPrimary}`,
  logo: `${siteUrl}${images.logo}`,
  telephone: "+55 16 99733-1529",
  address: {
    "@type": "PostalAddress",
    streetAddress: address.street,
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.postalCode,
    addressCountry: address.country,
  },
  areaServed: "Araraquara",
  sameAs: [instagram.url],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços, combos e pacotes",
    itemListElement: [
      ...services.map((service) => ({
        "@type": "Offer",
        price: service.price.toFixed(2),
        priceCurrency: "BRL",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
      ...combos.map((combo) => ({
        "@type": "Offer",
        price: combo.price.toFixed(2),
        priceCurrency: "BRL",
        itemOffered: {
          "@type": "Service",
          name: combo.name,
          description: combo.description,
        },
      })),
      ...plans.map((plan) => ({
        "@type": "Offer",
        price: plan.pricePerMonth.toFixed(2),
        priceCurrency: "BRL",
        itemOffered: {
          "@type": "Service",
          name: plan.name,
          description: `${plan.visitsPerMonth} atendimentos por mês — ${plan.services.join(", ")}`,
        },
      })),
    ],
  },
  potentialAction: {
    "@type": "ReserveAction",
    name: "Agendar horário",
    target: booking.url,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${bodoniModa.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Pular para o conteúdo
        </a>

        {children}

        <script
          type="application/ld+json"
          // Dados estruturados gerados a partir dos dados do próprio site.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
