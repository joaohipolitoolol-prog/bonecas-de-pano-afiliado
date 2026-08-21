# Prompt para a IA do afiliado

Você vai montar e publicar a página de vendas de **Bonecas de Pano** (Brasil) a partir deste repositório.

## Dados que o afiliado precisa te passar

Peça só estas duas coisas, se ainda não vieram na mensagem:

1. **Link do checkout** (Cakto, Hotmart ou outro) — URL completa, começando com `https://`
2. **ID do Pixel do Meta** (Facebook/Instagram) — só números, tipo `123456789012345`

Sem esses dois valores, não publique.

## O que fazer

1. Clone ou baixe este repositório. É um app Next.js simples. A página de vendas já está pronta em português, na raiz (`app/page.tsx`).
2. Abra `afiliado.config.ts` e cole:
   - o checkout em `checkoutUrl`
   - o Pixel em `metaPixelId`
3. Não altere textos, preços (R$ 37,90), imagens, layout, cores ou estrutura, a menos que o afiliado peça explicitamente.
4. Não adicione outros pixels, tags, pop-ups ou scripts de terceiros.
5. Rode `npm install` e `npm run build` para confirmar que fecha.
6. Publique na Vercel (projeto Next.js, build padrão). Se preferir variáveis de ambiente em vez de editar o arquivo:
   - `NEXT_PUBLIC_CHECKOUT_URL`
   - `NEXT_PUBLIC_META_PIXEL_ID`
7. Devolva ao afiliado o link público da página.

## Regras

- Este kit é só a **página de vendas**. Não existe pasta de produto/PDF aqui. Quem compra recebe o material pelo checkout do produtor.
- Os botões de compra devem apontar para o checkout do afiliado. Os parâmetros da URL (UTM etc.) já são repassados automaticamente.
- O Pixel só dispara se o ID for um número válido. Se vier vazio ou texto, não invente um ID.
- Idioma da página: `pt-BR`. Não traduza.
