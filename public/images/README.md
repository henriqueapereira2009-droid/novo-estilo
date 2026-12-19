# Imagens — Novo Estilo Barbearia

Coloque aqui as fotografias e vídeos locais do site. Todos os caminhos e textos
são configurados em `lib/site.ts`.

```
public/images/
  logo/           logotipo (PNG com fundo transparente)
  hero/           fotografia principal da abertura
  cortes/         fotografias de trabalhos / cortes (reserva para páginas e seções futuras)
  profissional/   retrato real do profissional
  barbearia/      fotografia real do ambiente
  galeria/        imagens e vídeos exibidos na galeria
```

## Estado atual

| Pasta / arquivo | Situação | Observação |
| --- | --- | --- |
| `logo/novo-estilo-logo.png` | presente | Versão com fundo transparente gerada a partir do logotipo enviado (172 × 144 px). |
| `hero/hero-principal.jpg` | presente, baixa resolução | Miniatura ampliada (688 × 1152 px) — substituir pelo original em alta. |
| `hero/hero-secundario.jpg` | presente, baixa resolução | Miniatura ampliada (688 × 864 px) — substituir pelo original em alta. |
| `cortes/corte-01.jpg`, `cortes/corte-02.jpg` | presentes, baixa resolução | Mesmas fotos do hero; pasta preparada para fotos de serviços. |
| `profissional/muriel.jpg` | presente (750 × 1328 px) | Foto real do Muriel; substituir pelo original se disponível. |
| `barbearia/` | vazia | O site exibe um espaço reservado ("Foto do ambiente"). |
| `galeria/corte-01.jpg`, `galeria/corte-02.jpg` | presentes, baixa resolução | 4 dos 6 espaços da galeria exibem espaços reservados. |

> As fotos de rosto e de corte disponíveis no projeto vieram de miniaturas de
> 172 px de largura. Elas foram ampliadas com tratamento em preto e branco/grão,
> mas ficam suaves em telas grandes. Sempre que possível, envie os arquivos
> originais (fotos de celular em resolução cheia já são suficientes).

## Tamanhos recomendados

| Uso | Proporção | Tamanho sugerido | Formato |
| --- | --- | --- | --- |
| Hero principal | vertical 3:5 | 1200 × 2000 px ou maior | JPG/WebP |
| Hero secundário | vertical 4:5 | 1000 × 1250 px ou maior | JPG/WebP |
| Profissional | vertical 4:5 | 1000 × 1250 px | JPG/WebP |
| Ambiente (`barbearia/`) | horizontal 4:3 | 1600 × 1200 px | JPG/WebP |
| Galeria | vertical 3:4 / 4:5, quadrada ou horizontal 4:3 | lado maior ≥ 1600 px | JPG/WebP/AVIF |
| Vídeo da galeria | vertical ou horizontal | 1080p, até ~15 s, MP4 (H.264) | MP4 |

O Next.js otimiza as imagens automaticamente (`next/image`), gerando versões
WebP/AVIF e redimensionando para cada tela. Ainda assim, use arquivos originais
de boa qualidade e evite enviar imagens já reduzidas.

## Como trocar cada imagem

1. **Hero** — substitua `hero/hero-principal.jpg` e/ou `hero/hero-secundario.jpg`
   mantendo os nomes (ou atualize os caminhos em `images` no `lib/site.ts`).
2. **Profissional** — substitua `profissional/muriel.jpg`.
3. **Sobre a barbearia** — adicione a foto em `barbearia/ambiente.jpg` e, em
   `lib/site.ts`, troque:

   ```ts
   about: null as string | null,
   ```

   por:

   ```ts
   about: "/images/barbearia/ambiente.jpg",
   ```

   O espaço reservado da seção "Sobre" passa a exibir a foto automaticamente,
   na proporção 4:3.
4. **Galeria** — os itens ficam no array `gallery` em `lib/site.ts`, na ordem em
   que aparecem no mosaico. Para cada foto, substitua um item `placeholder`:

   ```ts
   { type: "placeholder", label: "Ambiente", aspect: "aspect-[3/4]" },
   ```

   por:

   ```ts
   {
     type: "image",
     src: "/images/galeria/ambiente-01.jpg",
     alt: "Descrição objetiva da foto",
     width: 1200,
     height: 1600,
     caption: "Ambiente",
     aspect: "aspect-[3/4]",
   },
   ```

   `width` e `height` são as dimensões reais do arquivo (ajudam a evitar saltos
   de layout). `aspect` controla a proporção no mosaico — use `aspect-[3/4]`,
   `aspect-[4/5]`, `aspect-[3/5]`, `aspect-square` ou `aspect-[4/3]` para variar.
5. **Vídeo na galeria** — coloque o arquivo `.mp4` (e uma imagem de capa) em
   `galeria/` e use:

   ```ts
   {
     type: "video",
     src: "/images/galeria/video-01.mp4",
     poster: "/images/galeria/video-01-capa.jpg",
     alt: "Descrição do vídeo",
     caption: "Movimento",
     aspect: "aspect-[3/4]",
   },
   ```

   O mosaico mostra a capa com botão de reprodução e o visualizador ampliado
   reproduz o vídeo com controles nativos (reprodução com som, `playsInline`).
   Use MP4/H.264 para compatibilidade ampla com navegadores.

## Boas práticas

- Use apenas fotos reais da Novo Estilo Barbearia; não utilize imagens de banco
  como se fossem trabalhos da barbearia.
- Prefira JPG de alta qualidade ou WebP; PNG apenas para o logotipo/ícones.
- Ao substituir uma imagem mantendo o mesmo nome, reinicie o servidor de
  desenvolvimento se estiver rodando `next dev` (o otimizador mantém cache).
- Para vídeos, se possível comprima antes de subir (por exemplo, com HandBrake)
  para manter o carregamento leve.
