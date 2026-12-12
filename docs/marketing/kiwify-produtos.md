# Produtos na Kiwify (criados em 08/12/2026)

| Papel | Produto | Preço | ID do produto | Área de membros |
|---|---|---|---|---|
| Principal | Muse na Prática — e-book | R$ 37 | 9d8f6760-f36a-11f1-92fc-2f4d205e1d1a | 7b540c08-2851-4447-91e1-44e133f2d428 |
| Order bump | 100 pedidos prontos — biblioteca em PDF | R$ 17 | e8a115f0-f36a-11f1-9a56-e714df60d766 | 757089aa-40b3-446f-bcc1-021ad2c394f2 |
| Upsell | Muse para quem vende — caderno de implementação | R$ 67 | 130a7a20-f36b-11f1-9c94-03293139f0d3 | 73b0d77b-91ab-4d48-b255-4a7f8829874a |
| Downsell | Prospecção no Instagram — guia de conversas | R$ 37 | 3e124130-f36b-11f1-9c94-03293139f0d3 | 75c556a6-fcbe-4614-97db-5821dfc5cafb |

- Checkout do principal: https://pay.kiwify.com.br/sFPfP6B (está mostrando "Produto não está mais disponível").
- Página de vendas cadastrada em todos: https://www.instagram.com/muse_na_pratica (trocar pela landing quando ela for publicada).
- Categoria: Tecnologia da Informação. Imagens: `docs/criativos/kiwify/produto-*-600x500.jpg`.
- Entrega: em cada área de membros há um módulo "Seu e-book" com a aula "Baixe o seu e-book (PDF)" e o PDF anexado (`ebook/Muse-na-Pratica-ebook.pdf` e `docs/criativos/kiwify/pdf/*.pdf`).
- Order bump ligado no checkout do principal, com imagem: "Sim, quero os 100 pedidos prontos!".
- Checkout A: banner `banner-checkout.jpg` no topo.

## Falta

- Upsell e downsell: a Kiwify pede a URL de uma página de upsell hospedada (com o botão do "Gerador de upsell") e, para o downsell, a URL de uma página de downsell. Precisamos publicar essas duas páginas e depois ligar em Configurações → "Página de obrigado e upsell".

## Site publicado (Vercel)

- Projeto Vercel: `muse-na-pratica` (conta musenapratica-3701), deploy pela CLI.
- Landing: https://muse-na-pratica-nine.vercel.app/
- Upsell: https://muse-na-pratica-nine.vercel.app/upsell.html
- Downsell: https://muse-na-pratica-nine.vercel.app/downsell.html
- Variável na Vercel: `VITE_KIWIFY_CHECKOUT_URL` (produção e preview). `VITE_META_PIXEL_ID` ainda vazio.
