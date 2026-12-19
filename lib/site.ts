/**
 * Conteúdo central do site da Novo Estilo Barbearia.
 *
 * Todo texto, preço, serviço e link usado na página fica neste arquivo,
 * para que o proprietário consiga atualizar o site sem mexer nos componentes.
 */

/* -------------------------------------------------------------------------- */
/*  Marca e imagens                                                            */
/* -------------------------------------------------------------------------- */

export const site = {
  name: "Novo Estilo Barbearia",
  shortName: "Novo Estilo",
  tagline: "Corte, barba e presença.",
  description:
    "Novo Estilo Barbearia na Vila Xavier, em Araraquara-SP. Corte, barba, sobrancelha e limpeza de pele com agendamento online.",
  locale: "pt-BR",
} as const;

/**
 * Caminhos das imagens locais.
 * Estrutura de pastas em `public/images/`.
 */
export const images = {
  logo: "/images/logo/novo-estilo-logo.png",
  heroPrimary: "/images/hero/hero-principal.jpg",
  heroSecondary: "/images/hero/hero-secundario.jpg",
  professional: "/images/profissional/muriel.jpg",
  /** Foto real do ambiente — ainda não disponível. */
  about: null as string | null,
} as const;

/* -------------------------------------------------------------------------- */
/*  Contato e localização                                                      */
/* -------------------------------------------------------------------------- */

export const address = {
  street: "Av. José de Alencar, 535",
  district: "Vila Cidade Industrial (Vila Xavier)",
  city: "Araraquara",
  state: "SP",
  postalCode: "14810-205",
  country: "BR",
  full: "Av. José de Alencar, 535 - Vila Cidade Industrial (Vila Xavier), Araraquara - SP, 14810-205",
} as const;

const mapsQuery = encodeURIComponent(address.full);

export const maps = {
  /** Abre o Google Maps já com a rota até a barbearia. */
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  /** Mapa incorporado (sem necessidade de chave de API). */
  embed: `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`,
  /** Busca simples pelo endereço. */
  search: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
} as const;

export const whatsapp = {
  /** Número no formato internacional, apenas dígitos — usado nos links do wa.me. */
  number: "5516997331529",
  /** Número como exibido no site. */
  display: "(16) 99733-1529",
  defaultMessage: "Olá! Vim pelo site da Novo Estilo Barbearia e gostaria de agendar um horário.",
} as const;

/** Monta um link do WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message: string = whatsapp.defaultMessage): string {
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const instagram = {
  handle: "@novo_estiilo_barbearia",
  url: "https://www.instagram.com/novo_estiilo_barbearia/",
} as const;

/* -------------------------------------------------------------------------- */
/*  Agendamento                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Agendamento online.
 *
 * Hoje o destino é o Dom Agenda. Quando existir um sistema próprio de
 * agendamento, basta trocar `booking.url` (ou adaptar `bookingUrl()` para
 * apontar para uma rota interna, ex.: `/agendar`, recebendo o serviço desejado).
 * Nenhum calendário ou horário é simulado neste site.
 */
export const booking = {
  provider: "Dom Agenda",
  url: "https://novo-estilo-barbearia.domagenda.com/",
} as const;

/** Retorna o link de agendamento. Ponto único de troca para integração futura. */
export function bookingUrl(): string {
  return booking.url;
}

/* -------------------------------------------------------------------------- */
/*  Navegação                                                                  */
/* -------------------------------------------------------------------------- */

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Profissional", href: "#profissional" },
  { label: "Pacotes", href: "#pacotes" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Serviços                                                                   */
/* -------------------------------------------------------------------------- */

export type Service = {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
};

/** Serviços individuais. */
export const services: Service[] = [
  {
    id: "corte",
    name: "Corte",
    description: "Corte de cabelo com acabamento.",
    durationMinutes: 60,
    price: 35,
  },
  {
    id: "barba",
    name: "Barba",
    description: "Barba feita com acabamento.",
    durationMinutes: 30,
    price: 25,
  },
  {
    id: "sobrancelha",
    name: "Sobrancelha",
    description: "Acabamento de sobrancelha.",
    durationMinutes: 15,
    price: 10,
  },
  {
    id: "pezinho",
    name: "Pezinho",
    description: "Acabamento do contorno do corte.",
    durationMinutes: 15,
    price: 10,
  },
  {
    id: "limpeza-de-pele",
    name: "Limpeza de pele",
    description: "Limpeza de pele do rosto.",
    durationMinutes: 25,
    price: 15,
  },
];

/** Combos — apresentados em destaque, separados dos serviços individuais. */
export const combos: Service[] = [
  {
    id: "corte-barba",
    name: "Corte + Barba",
    description: "Corte de cabelo e barba no mesmo atendimento.",
    durationMinutes: 60,
    price: 50,
  },
  {
    id: "corte-barba-sobrancelha",
    name: "Corte + Barba + Sobrancelha",
    description: "Corte, barba e sobrancelha em um único atendimento.",
    durationMinutes: 50,
    price: 60,
  },
  {
    id: "corte-sobrancelha",
    name: "Corte + Sobrancelha",
    description: "Corte de cabelo e sobrancelha no mesmo atendimento.",
    durationMinutes: 40,
    price: 45,
  },
];

/** Produto vendido na barbearia — não é um serviço de corte. */
export const product = {
  name: "Pomada Million",
  description: "Pomada de finalização.",
  price: 35,
  note: "Consulte disponibilidade na barbearia.",
  whatsappMessage: "Olá! Gostaria de consultar a disponibilidade da Pomada Million.",
} as const;

/* -------------------------------------------------------------------------- */
/*  Profissional                                                               */
/* -------------------------------------------------------------------------- */

export const professional = {
  name: "Muriel",
  /**
   * Texto editável de apresentação. Mantido curto e sem informações
   * inventadas — complete com a biografia desejada quando quiser.
   */
  bio: "Muriel atende na Novo Estilo Barbearia, na Vila Xavier, em Araraquara.",
  imageAlt: "Muriel, profissional da Novo Estilo Barbearia",
} as const;

/* -------------------------------------------------------------------------- */
/*  Pacotes e assinaturas                                                      */
/* -------------------------------------------------------------------------- */

export type Plan = {
  id: string;
  name: string;
  pricePerMonth: number;
  visitsPerMonth: number;
  services: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "basico",
    name: "Plano Básico",
    pricePerMonth: 80,
    visitsPerMonth: 2,
    services: ["Corte", "Sobrancelha"],
  },
  {
    id: "mensal",
    name: "Plano Mensal",
    pricePerMonth: 100,
    visitsPerMonth: 4,
    services: ["Corte"],
  },
  {
    id: "ouro",
    name: "Plano Ouro",
    pricePerMonth: 170,
    visitsPerMonth: 4,
    services: ["Barba", "Corte + Barba", "Sobrancelha"],
    featured: true,
  },
];

export const plansNote =
  "O pagamento é realizado na barbearia, conforme a modalidade escolhida e as condições vigentes.";

/* -------------------------------------------------------------------------- */
/*  Galeria                                                                    */
/* -------------------------------------------------------------------------- */

export type GalleryItem =
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
      /** Classes de proporção usadas no mosaico. */
      aspect: string;
    }
  | {
      type: "video";
      /** Caminho local de um vídeo (ex.: /images/galeria/video-01.mp4). */
      src: string;
      /** Imagem de capa exibida antes da reprodução. */
      poster: string;
      alt: string;
      aspect: string;
      caption?: string;
    }
  | {
      /** Espaço reservado para uma foto que ainda será adicionada. */
      type: "placeholder";
      label: string;
      aspect: string;
    };

/**
 * Itens da galeria, na ordem em que aparecem no mosaico.
 * Para adicionar uma foto: coloque o arquivo em `public/images/galeria/`
 * e troque o item `placeholder` correspondente por um item `image`.
 */
export const gallery: GalleryItem[] = [
  {
    type: "image",
    src: "/images/galeria/corte-01.jpg",
    alt: "Corte masculino com degradê e barba alinhada, feito na Novo Estilo Barbearia",
    width: 688,
    height: 1152,
    caption: "Corte + barba",
    aspect: "aspect-[3/5]",
  },
  {
    type: "image",
    src: "/images/galeria/corte-02.jpg",
    alt: "Registro do atendimento de corte na Novo Estilo Barbearia",
    width: 688,
    height: 864,
    caption: "Na cadeira",
    aspect: "aspect-[4/5]",
  },
  { type: "placeholder", label: "Ambiente", aspect: "aspect-[3/4]" },
  { type: "placeholder", label: "Detalhe", aspect: "aspect-square" },
  { type: "placeholder", label: "Corte", aspect: "aspect-[4/5]" },
  { type: "placeholder", label: "Barba", aspect: "aspect-[3/4]" },
];

/* -------------------------------------------------------------------------- */
/*  A barbearia (texto editável)                                               */
/* -------------------------------------------------------------------------- */

export const about = {
  /** Texto curto e editável sobre a barbearia. */
  text: "A Novo Estilo Barbearia atende na Vila Xavier, em Araraquara. Corte, barba, sobrancelha e limpeza de pele em um só lugar, com agendamento online.",
  imageAlt: "Ambiente da Novo Estilo Barbearia",
  /** Legenda exibida enquanto a foto do ambiente não estiver disponível. */
  imagePlaceholderLabel: "Foto do ambiente",
} as const;

/* -------------------------------------------------------------------------- */
/*  Comodidades e formas de pagamento                                          */
/* -------------------------------------------------------------------------- */

export const amenities = [
  { id: "wifi", label: "Wi-Fi liberado para clientes" },
  { id: "parking", label: "Estacionamento disponível" },
] as const;

export const payments = [
  { id: "cash", label: "Dinheiro" },
  { id: "card", label: "Cartão de débito e crédito" },
  { id: "pix", label: "PIX" },
] as const;

export const paymentNote = "O pagamento dos atendimentos é realizado na barbearia.";

/* -------------------------------------------------------------------------- */
/*  Formatação                                                                 */
/* -------------------------------------------------------------------------- */

const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Formata um valor em reais: 35 → "R$ 35,00". */
export function brl(value: number): string {
  return brlFormatter.format(value);
}
