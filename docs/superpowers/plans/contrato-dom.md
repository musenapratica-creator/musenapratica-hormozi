# Contrato de HTML entre a landing page e as animações

## Estrutura e acessibilidade

- Cabeçalho: `<header class="site-header">` com âncoras para demonstração, entregas, oferta e FAQ. O sentinela `[data-header-sentinel]` controla `is-scrolled` por `IntersectionObserver`.
- Seções diretas de `<main>`, nesta ordem: `topo`, `comparacao`, `demonstracao`, `beneficios`, `para-quem`, `modulos`, `entregas`, `bonus`, `oferta`, `faq`, `chamada-final`.
- Todo link de compra é `<a class="cta" data-cta href="#oferta">…</a>`. `main.ts` substitui o `href` pelo checkout e registra o evento de clique.
- A demonstração acessível vive em `#demonstracao`. `[data-demo-tabs]` recebe o `role="tablist"`; cada botão usa `role="tab"`, `aria-selected` e `aria-controls="demo-phone"`.
- `#demo-phone` usa `role="group"` e recebe `aria-labelledby` da aba selecionada. O conteúdo é escrito antes de qualquer animação: `.phone__prompt`, três `.result-card`, `.phone__steps` e `.phone__savings`.
- Cada cenário contém quatro etapas `.phone__step`. A animação marca uma etapa por vez com `.is-complete`; a troca de aba atualiza o DOM e reinicia o roteiro.
- `[data-reveal]` fica na etiqueta, subtítulo, CTA principal e guia do topo. O `h1` nunca recebe esse atributo nem começa escondido.
- `[data-batch]` marca cartões de comparação, benefícios, público e entregas. O conteúdo permanece visível sem JavaScript ou com movimento reduzido.
- Imagens têm `width`, `height`, `alt` e `decoding="async"`. Apenas a imagem do guia do topo usa `fetchpriority="high"`; as outras usam `loading="lazy"`.
- O guia continua como figura principal do hero em `.avatar--hero`; `.avatar--hero-muse` coloca ao lado a imagem ilustrativa do assistente, com legenda própria.
- A demonstração coloca `.demo-character` ao lado de `.phone`; o cabeçalho `.phone__topbar` inclui `.phone__avatar`, um recorte redondo da mesma imagem pensativa.

## Movimento

- `src/motion/hero.ts` anima a aurora, o degradê do título, os chips, o anel orbital, a entrada/flutuação do guia e a entrada/flutuação fora de fase do Muse.
- `src/motion/phone-demo.ts` anima o roteiro ativo, marca as etapas, balança o Muse enquanto o pedido é digitado, dá um salto quando os resultados aparecem, pausa fora da tela e atende ao botão de pausar/continuar.
- `src/motion/scroll.ts` revela cartões e preenche o progresso da timeline. `src/motion/offer.ts` anima o preço e o brilho dos CTAs.
- `src/motion/index.ts` não cria animações quando `prefers-reduced-motion: reduce` está ativo. O conteúdo estático já mostra o estado final.
- Marcadores do ScrollTrigger só aparecem quando `VITE_MOTION_MARKERS === '1'`.

## Barra fixa e oferta

- `.sticky-cta` começa com `hidden` e só aparece abaixo de 768 px depois que o CTA do topo sai da tela.
- A barra some quando `#oferta` ou `#chamada-final` entra na tela.
- `#oferta [data-price="37"]` mantém o preço visível como `R$ 37`; a oferta inclui `.cta__shine` e quatro selos de confiança.

## Consentimento e fallback

- O banner de consentimento continua sob responsabilidade de `src/consent.ts`; o Pixel só carrega depois do aceite.
- Se o JavaScript falhar, o texto, imagens, módulos, perguntas e links de compra permanecem disponíveis. O HTML inicial da demonstração usa o cenário de compras.
