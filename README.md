# Página de vendas — Bonecas de Pano (afiliados)

Página pronta em português (Brasil). Você só cola o **link do seu checkout** e o **número do seu Pixel**. O restante já está montado.

Este repositório **não inclui o produto** (PDFs/ZIP). Quem compra recebe o material pelo checkout, depois do pagamento.

## O que você manda para a sua IA

Copie o bloco abaixo, preencha as duas linhas e jogue na Cursor, ChatGPT, Claude ou similar:

```
Use este repositório: https://github.com/joaohipolitoolol-prog/bonecas-de-pano-afiliado

Siga o arquivo PROMPT-PARA-IA.md.

Meu checkout: COLE_AQUI
Meu Pixel do Meta: COLE_AQUI

Publique a página na Vercel e me devolva o link.
```

## Se for fazer na mão

1. Abra `afiliado.config.ts`
2. Cole o link do checkout em `checkoutUrl`
3. Cole o ID do Pixel em `metaPixelId` (só números)
4. Rode:

```bash
npm install
npm run dev
```

5. Publique na [Vercel](https://vercel.com): importe este repositório, cole o checkout e o Pixel nas variáveis `NEXT_PUBLIC_CHECKOUT_URL` e `NEXT_PUBLIC_META_PIXEL_ID` (ou deixe no `afiliado.config.ts`) e faça o deploy.

Pronto. A página sobe em português, os botões apontam para o seu checkout e o Pixel dispara na visita.
