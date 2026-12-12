# Muse na Prática

Landing page, e-book e material de divulgação do **Muse na Prática**, e-book independente que ensina a usar o Muse, o agente de IA da Meta, no dia a dia: comprar mais barato, planejar viagens, organizar o Instagram e vender melhor.

- **Produto:** e-book em PDF (9 capítulos, 20 pedidos prontos, bônus de Instagram)
- **Preço:** R$ 37, pagamento único
- **Venda e entrega:** Cakto
- **Tráfego:** Meta Ads (Reels e Feed), com o Pixel ligado só depois do consentimento (LGPD)

> E-book independente, sem vínculo com a Meta. Muse é marca da Meta Platforms. O guia 3D e a personagem Muse da página são ilustrações criadas com IA e aparecem com essa identificação.

---

## Sumário

- [Stack](#stack)
- [Começando](#começando)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Scripts](#scripts)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como a página funciona](#como-a-página-funciona)
- [E-book em PDF](#e-book-em-pdf)
- [Criativos e vídeos](#criativos-e-vídeos)
- [Regras de conteúdo](#regras-de-conteúdo)
- [Testes](#testes)
- [Deploy](#deploy)
- [Documentação](#documentação)

---

## Stack

| Camada | Tecnologia |
|---|---|
| Build | [Vite 8](https://vite.dev/) (páginas estáticas, sem framework) |
| Linguagem | TypeScript em modo estrito |
| Animações | [GSAP 3](https://gsap.com/) com ScrollTrigger |
| Fonte | Sora (`@fontsource-variable/sora`), servida localmente |
| Testes | Vitest + jsdom |
| Checkout | Cakto, com repasse de UTMs |
| Métricas | Meta Pixel, só depois do consentimento |

O resultado é um site estático em `dist/`, que pode ir para Netlify, Vercel ou qualquer hospedagem de arquivos.

## Começando

Pré-requisito: Node.js 20 ou mais recente.

```bash
git clone https://github.com/devjpedro05/muse-infoproduto.git
cd muse-infoproduto
npm install
cp .env.example .env.local     # preencha o link do checkout
npm run dev                    # http://localhost:5173
```

## Variáveis de ambiente

Ficam em `.env.local`, que nunca vai para o Git. O modelo é `.env.example`.

| Variável | Obrigatória | Descrição |
|---|---|---|
| `VITE_CAKTO_CHECKOUT_URL` | Sim | Link do checkout. Precisa começar com `https://pay.cakto.com.br/`; se faltar ou estiver errado, o build para com um erro em português. |
| `VITE_META_PIXEL_ID` | Não | ID do Pixel da Meta. Sem ele, a página funciona normalmente e não rastreia nada. |

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run typecheck` | Checa os tipos (`tsc --noEmit`) |
| `npm test` | Roda a suíte de testes uma vez |
| `npm run build` | Checa os tipos e gera `dist/` com as 3 páginas |
| `npm run preview` | Serve o `dist/` localmente para conferir o build |
| `node ebook/build.mjs` | Gera o PDF do e-book (veja abaixo) |

Antes de commitar, os quatro gates do projeto precisam passar:

```bash
npm run typecheck && npm test && npm run build && git diff --check
```

## Estrutura de pastas

```
.
├── index.html               # landing page
├── privacidade.html         # política de privacidade
├── termos.html              # termos de uso
├── public/
│   ├── img/                 # imagens em WebP (guia 3D, personagem Muse, usos, pacote)
│   ├── og.png               # imagem de compartilhamento
│   └── favicon.svg
├── src/
│   ├── main.ts              # liga tudo: config, links do checkout, Pixel, consentimento, animações
│   ├── config.ts            # lê e valida as variáveis de ambiente
│   ├── checkout-link.ts     # monta o link da Cakto repassando UTMs, src e sck
│   ├── consent.ts           # banner de cookies (LGPD) e preferência salva
│   ├── pixel.ts             # carrega o Pixel e envia eventos, só com consentimento
│   ├── demo-script.ts       # roteiros da demonstração no celular (compras, viagem, Instagram, negócio)
│   ├── demo-tabs.ts         # abas da seção de demonstração
│   ├── site-header.ts       # cabeçalho fixo e menu mobile
│   ├── styles.css           # tema lavanda da página
│   ├── legal.css            # estilo das páginas legais
│   └── motion/              # todas as animações GSAP
│       ├── index.ts         #   ponto de entrada; respeita prefers-reduced-motion
│       ├── gate.ts          #   decide se anima
│       ├── hero.ts          #   entrada do topo
│       ├── phone-demo.ts    #   conversa animada no celular
│       ├── scroll.ts        #   revelações por rolagem
│       ├── offer.ts         #   destaque da oferta
│       └── sticky-cta.ts    #   botão de compra fixo no mobile
├── tests/                   # um arquivo de teste por módulo, mais page e legal
├── ebook/                   # fonte do e-book (HTML + CSS) e gerador de PDF
└── docs/                    # especificação, planos, plano de tráfego e roteiros dos vídeos
```

## Como a página funciona

**Seções**, em ordem: topo com o guia e a personagem Muse, comparação, demonstração no celular (4 abas), benefícios, para quem é, os 8 capítulos, o que você recebe, bônus, oferta, perguntas frequentes e chamada final.

**Fluxo de compra:**

1. O anúncio leva para a página com UTMs, por exemplo `?utm_source=meta&utm_campaign=VND-TESTE&utm_content=C01`.
2. `checkout-link.ts` copia `utm_*`, `src` e `sck` para todos os botões de compra.
3. O visitante cai no checkout da Cakto, que registra de qual anúncio veio a venda.

**Privacidade:**

- O Pixel só carrega depois que o visitante clica em aceitar no banner.
- Recusar guarda a escolha e nada é rastreado.
- O clique em comprar envia `InitiateCheckout` com `{ value: 37, currency: 'BRL' }`.

**Animações:**

- Ficam só em `src/motion/`.
- Com `prefers-reduced-motion` ligado, a página aparece completa e sem movimento.

## E-book em PDF

A fonte está em `ebook/ebook.html` e `ebook/ebook.css`, em formato A5 com o mesmo visual lavanda da página. Para gerar o PDF:

```bash
node ebook/build.mjs
```

O script usa o Edge ou o Chrome em modo headless e grava `ebook/Muse-na-Pratica-ebook.pdf` (cerca de 31 páginas). O PDF não vai para o Git: ele é o produto vendido e só deve ser entregue pela Cakto.

## Criativos e vídeos

- **Plano de tráfego:** `docs/Plano-Trafego-e-Criativos.pdf`, com as campanhas `VND-TESTE` e `VND-REMARKETING`, os criativos C01–C10 e a rotina dos primeiros 30 dias.
- **Roteiros dos vídeos:** `docs/criativos/higgsfield-videos.md`, com o gancho, a prova e a oferta de cada criativo, os modelos de vídeo usados e as regras dos prompts.
- **Vídeos gerados** (Higgsfield e Google Flow): ficam em `docs/criativos/videos/`, fora do Git.

Estrutura de cada anúncio em vídeo: **0–3 s gancho** com o guia → **3–20 s prova** com gravação real da tela do Muse → **20–30 s oferta**: e-book, R$ 37, link.

## Regras de conteúdo

Valem para a página, o e-book e os anúncios. Os testes conferem parte delas.

- Nunca dizer que o produto é oficial ou ligado à Meta. Termos proibidos: *oficial*, *parceiro/parceira da Meta*, *Meta partner*, *certificado pela Meta*.
- Nunca prometer ganho. Termos proibidos: *ganhe R$*, *renda extra (garantida)*, *prospecta sozinho*, *comandos secretos*, *funcionário digital*, *lançamento*.
- O produto é um **e-book**. Termos proibidos: *curso em vídeo*, *aulas gravadas*, *módulos em vídeo*, *assistir*.
- Nada de logo, cores ou identidade visual da Meta ou do Muse.
- O guia 3D e a personagem Muse sempre aparecem identificados como criados com IA.
- Nada de depoimento inventado. A prova nos anúncios é gravação real; preços que aparecem em vídeos gerados por IA são marcados como ilustrativos.

## Testes

```bash
npm test
```

São 55 testes em `tests/`:

- `config`: variáveis obrigatórias e formato do link da Cakto.
- `checkout-link`: repasse e sobrescrita de UTMs.
- `consent` e `pixel`: o Pixel não carrega sem consentimento; evento e valor do checkout.
- `page`:
  - estrutura das seções e textos obrigatórios;
  - termos proibidos;
  - as 10 imagens com `alt`, tamanho e `loading`;
  - identificação "criada com IA" dos personagens.
- `legal`: aviso de independência da Meta e conteúdo das páginas legais.
- `demo-*`, `site-header`, `sticky-cta`, `motion-*`: comportamento dos componentes e das animações, inclusive com movimento reduzido.

## Deploy

1. Configure `VITE_CAKTO_CHECKOUT_URL` e, se for usar, `VITE_META_PIXEL_ID` nas variáveis de ambiente da hospedagem.
2. Comando de build: `npm run build`. Pasta publicada: `dist/`.
3. Depois de publicar, teste o fluxo de compra:
   - abra a página com `?utm_source=teste&utm_content=C01`;
   - clique em comprar;
   - confira que a UTM chegou à Cakto.

Ainda falta, antes de anunciar:

- trocar o e-mail de contato provisório (`contato@exemplo.com.br`) em `privacidade.html` e `termos.html`;
- criar o produto e o checkout na Cakto;
- fazer o primeiro deploy.

## Documentação

| Documento | Conteúdo |
|---|---|
| `docs/superpowers/specs/2026-12-08-etapa1-landing-checkout.md` | Especificação da landing page e do checkout |
| `docs/superpowers/plans/2026-12-08-etapa1-landing-checkout.md` | Plano de implementação, com as regras globais |
| `docs/superpowers/plans/contrato-dom.md` | Contrato de IDs e classes que os scripts esperam no HTML |
| `docs/superpowers/plans/2026-12-08-trafego-e-criativos.md` | Plano de tráfego e criativos (fonte do PDF) |
| `docs/criativos/higgsfield-videos.md` | Roteiros e prompts dos vídeos |
| `AGENTS.md` | Convenções de código para agentes de IA que trabalham no projeto |

---

Projeto privado. Todos os direitos reservados.
