# Novo Estilo Barbearia — site institucional

Página inicial (landing page) premium para a **Novo Estilo Barbearia**, na Vila
Xavier, em Araraquara-SP. O objetivo principal é apresentar os serviços e levar
o visitante ao agendamento online.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19 + TypeScript
- Tailwind CSS v4
- [Lucide React](https://lucide.dev) (ícones; Instagram e WhatsApp em SVG próprio)
- `next/image` com imagens locais e `next/font` (Bodoni Moda + Geist)

## Como rodar

Requisitos: Node.js 20+ (o projeto foi verificado com Node 26) e npm.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # serve o build de produção
npm run lint     # ESLint
```

## Estrutura

```
app/
  layout.tsx          fontes, metadados pt-BR, Open Graph, JSON-LD (HairSalon)
  page.tsx            composição das seções da página
  globals.css         tokens de cor, tipografia, animações e utilitários
  icon.png            favicon (logotipo)
  apple-icon.png      ícone para iOS
components/
  site-header.tsx     cabeçalho fixo discreto + menu mobile acessível
  hero.tsx            abertura com fotografia real em diagonal
  services.tsx        serviços individuais, combos e produto (Pomada Million)
  professional.tsx    apresentação do profissional Muriel
  plans.tsx           pacotes e assinaturas
  gallery.tsx         mosaico da galeria + visualizador ampliado (imagem/vídeo)
  about.tsx           sobre a barbearia (texto + foto do ambiente)
  amenities-payments.tsx  comodidades e formas de pagamento
  contact.tsx         localização, mapa, WhatsApp e Instagram
  site-footer.tsx     rodapé
  reveal.tsx          animação de entrada ao rolar (respeita reduced motion)
  icons.tsx           ícones de Instagram e WhatsApp
  ui/button-link.tsx  link com aparência de botão reutilizável
  section-heading.tsx, media-placeholder.tsx
lib/
  site.ts             TODO o conteúdo: textos, serviços, preços, planos,
                      links, endereço e manifesto da galeria
public/images/        ver public/images/README.md
```

## Onde editar o conteúdo

Praticamente todo o conteúdo da página está centralizado em `lib/site.ts`:
textos, serviços, combos, produto, planos, galeria, endereço, WhatsApp,
Instagram e o link de agendamento. Os componentes apenas consomem esses dados.

- **Serviços / preços / combos / planos**: arrays `services`, `combos`,
  `plans` e o objeto `product` em `lib/site.ts`.
- **Agendamento**: `booking.url` (hoje Dom Agenda) e a função `bookingUrl()`.
  Para migrar para um sistema próprio, basta alterar esse ponto — por exemplo,
  apontar para uma rota interna `/agendar`.
- **Comodidades e pagamentos**: `amenities`, `payments`, `paymentNote`.
- **Textos institucionais**: `about.text`, `professional.bio`, `site.tagline`.
- **Imagens e galeria**: `images` e `gallery`, com instruções em
  `public/images/README.md`.

## Integrações e configuração

| Item | Situação |
| --- | --- |
| Agendamento | Links externos para `https://novo-estilo-barbearia.domagenda.com/`. Nenhuma reserva real acontece neste site. |
| WhatsApp | Links `wa.me/5516997331529` com mensagens pré-preenchidas. |
| Instagram | Link para `@novo_estiilo_barbearia`. |
| Google Maps | Mapa incorporado por iframe (sem chave de API) + links de rota. |
| Banco de dados / autenticação | Não utilizado. O site é totalmente estático. |

### Variável de ambiente

Defina `NEXT_PUBLIC_SITE_URL` em produção (ex.: `https://seu-dominio.com.br`)
para que `metadataBase`, Open Graph, canonical e JSON-LD usem a URL correta:

```bash
NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br npm run build
```

Sem a variável, o padrão é `http://localhost:3000`.

## Pendências conhecidas

- Substituir as fotos em baixa resolução (hero, profissional, galeria) pelos
  arquivos originais em alta qualidade.
- Adicionar a foto real do ambiente da barbearia (`public/images/barbearia/`).
- Preencher os espaços reservados restantes da galeria com fotos/vídeos reais.
- Em produção: publicar na hospedagem, configurar o domínio e
  `NEXT_PUBLIC_SITE_URL`; confirmar que o iframe do Google Maps carrega
  normalmente no domínio final.
- Avaliar a futura integração com sistema próprio de agendamento (ponto único:
  `bookingUrl()` em `lib/site.ts`).
