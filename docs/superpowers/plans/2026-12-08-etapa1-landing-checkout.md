# Etapa 1 — Landing page + checkout Kiwify: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar a landing page do “Muse na Prática” que leva o visitante ao checkout da Kiwify com os parâmetros de rastreio preservados e mede a visita e o clique de compra no Pixel da Meta, respeitando o consentimento de cookies.

**Architecture:** Site estático (Vite + TypeScript, sem framework). A página tem HTML escrito à mão e quatro módulos pequenos e testáveis: configuração, link de checkout, consentimento e Pixel. As animações ficam em `src/motion/`, separadas da lógica de venda: se falharem, a página continua vendendo. `main.ts` liga tudo. Pagamento, order bump, upsell, entrega e o evento `Purchase` ficam na Kiwify. O deploy é na Netlify.

**Tech Stack:** Node 20+, Vite 6, TypeScript 5 (strict), GSAP 3 (ScrollTrigger, TextPlugin), fonte Sora via `@fontsource-variable/sora`, Vitest 3 com jsdom, Lighthouse CLI, Netlify.

**Spec:** [docs/superpowers/specs/2026-12-08-etapa1-landing-checkout.md](../specs/2026-12-08-etapa1-landing-checkout.md)

## Global Constraints

- Pasta do projeto: `muse-infoproduto/`. Todos os caminhos abaixo são relativos a ela.
- Textos visíveis em português do Brasil; nomes no código em inglês.
- Preço exibido: `R$ 37`. Valor do `InitiateCheckout`: `{ value: 37, currency: 'BRL' }`.
- `VITE_KIWIFY_CHECKOUT_URL` obrigatória e começando com `https://pay.kiwify.com.br/`; `VITE_META_PIXEL_ID` opcional.
- Parâmetros repassados ao checkout, nesta ordem: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `src`, `sck`.
- Chave do consentimento no `localStorage`: `muse_consent_v1`, valores `granted` ou `denied`.
- Aviso do rodapé, exato: `E-book independente, sem vínculo com a Meta. Muse é marca da Meta Platforms.`
- Termos proibidos no HTML (sem diferenciar maiúsculas): `oficial`, `parceiro meta`, `parceira da meta`, `meta partner`, `certificado pela meta`, `ganhe r$`, `renda extra garantida`, `prospecta sozinho`.
- Sem logo, cores ou identidade visual da Meta/Muse.
- Cores (variáveis CSS em `:root`): `--bg: #07060F`, `--text: #F4F3FF`, `--muted: #A9A6C7`, `--accent: #5B3DF5`, `--accent-2: #8B5CF6`, `--cyan: #22D3EE`, `--glass: rgba(255,255,255,.04)`, `--glass-border: rgba(255,255,255,.10)`. Fonte: Sora variável.
- Animar só `transform`, `opacity` e `background-position`. Nada de `filter: blur` animado.
- O título `h1` nunca começa escondido nem deslocado.
- Com `prefers-reduced-motion: reduce`, nenhuma animação GSAP é criada.
- Metas no celular (Lighthouse, perfil móvel): Desempenho ≥ 85, LCP ≤ 2,5 s, CLS ≤ 0,1; JS total ≤ 90 KB gzip.
- UX (spec, “Regras de UX”): contraste ≥ 4,5:1, `:focus-visible` em todo link e botão, toque ≥ 44×44 px, corpo 16 px/1,5, ícones SVG Lucide (sem emoji), transições de hover/foco 150–300 ms, larguras de teste 375/768/1024/1440.
- Trabalhar no branch `feat/muse-landing`.

## Review Focus

1. **O link da Kiwify já vem com `?`** (ex.: `https://pay.kiwify.com.br/abc?coupon=X`): os UTMs precisam ser somados sem perder o `coupon`. Teste na Task 2.
2. **Visitante chega sem UTMs ou com parâmetros estranhos** (`fbclid`, `gclid`, vazios): o link fica limpo, sem `utm_source=` vazio. Teste na Task 2.
3. **Recusou cookies e voltou outro dia:** nenhum script do Facebook carrega e o aviso não reaparece. Teste na Task 3.
4. **JavaScript das animações falha ou demora** (rede 3G, bloqueador, erro): o conteúdo não pode ficar invisível. Teste na Task 6.
5. **Celular de 360 px e celular fraco:** sem rolagem horizontal, botão de compra visível sem rolar, animações sem travar a rolagem e metas do Lighthouse cumpridas. Verificação no navegador nas Tasks 5 e 6.

---

### Task 1: Projeto e configuração

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `.env.example`, `.gitignore`, `src/config.ts`
- Test: `tests/config.test.ts`

**Interfaces:**
- Produces: `type SiteConfig = { checkoutUrl: string; pixelId: string | null }` e `readConfig(env: Record<string, string | undefined>): SiteConfig` em `src/config.ts`.

- [ ] **Step 1: Criar o branch e o projeto**

Run: `git checkout -b feat/muse-landing`, depois `npm create vite@latest . -- --template vanilla-ts` dentro de `muse-infoproduto/` (aceitar arquivos existentes; apagar `src/counter.ts`, `src/typescript.svg`, `public/vite.svg`) , `npm i gsap @fontsource-variable/sora` e `npm i -D vitest jsdom lighthouse`.
Em `vite.config.ts`: `build.rollupOptions.input` com `index.html`, `privacidade.html`, `termos.html`; `test.environment = 'jsdom'`. Script `"test": "vitest run"` no `package.json`. `.env.example` com as duas variáveis vazias; `.env` no `.gitignore`.

- [ ] **Step 2: Escrever o teste que falha**

```ts
import { describe, it, expect } from 'vitest';
import { readConfig } from '../src/config';

const URL_OK = 'https://pay.kiwify.com.br/AbC123';

describe('readConfig', () => {
  it('lê checkout e pixel', () => {
    expect(readConfig({ VITE_KIWIFY_CHECKOUT_URL: URL_OK, VITE_META_PIXEL_ID: '123' }))
      .toEqual({ checkoutUrl: URL_OK, pixelId: '123' });
  });
  it('pixel vazio vira null', () => {
    expect(readConfig({ VITE_KIWIFY_CHECKOUT_URL: URL_OK, VITE_META_PIXEL_ID: '  ' }).pixelId).toBeNull();
  });
  it('falha sem checkout', () => {
    expect(() => readConfig({})).toThrow('VITE_KIWIFY_CHECKOUT_URL');
  });
  it('falha com checkout fora da Kiwify', () => {
    expect(() => readConfig({ VITE_KIWIFY_CHECKOUT_URL: 'https://exemplo.com/x' })).toThrow('pay.kiwify.com.br');
  });
});
```

- [ ] **Step 3: Rodar e ver falhar** — `npm test -- tests/config.test.ts` → FAIL (módulo não existe).
- [ ] **Step 4: Implementar `readConfig`** em `src/config.ts`, com `trim()` nos dois valores e mensagens de erro em português contendo o nome da variável e o prefixo exigido.
- [ ] **Step 5: Rodar e ver passar** — `npm test -- tests/config.test.ts` → 4 passed.
- [ ] **Step 6: Commit** — `git add -A && git commit -m "feat: projeto Vite e leitura da configuração"`

---

### Task 2: Link do checkout com UTMs

**Files:**
- Create: `src/checkout-link.ts`
- Test: `tests/checkout-link.test.ts`

**Interfaces:**
- Produces: `TRACKING_PARAMS` (tupla readonly da Global Constraints) e `buildCheckoutUrl(baseUrl: string, pageSearch: string): string`.

- [ ] **Step 1: Escrever o teste que falha**

```ts
import { describe, it, expect } from 'vitest';
import { buildCheckoutUrl } from '../src/checkout-link';

const BASE = 'https://pay.kiwify.com.br/AbC123';

describe('buildCheckoutUrl', () => {
  it('repassa UTMs, src e sck', () => {
    expect(buildCheckoutUrl(BASE, '?utm_source=fb&utm_campaign=teste&src=ig&sck=c1'))
      .toBe(`${BASE}?utm_source=fb&utm_campaign=teste&src=ig&sck=c1`);
  });
  it('sem parâmetros devolve o link limpo', () => {
    expect(buildCheckoutUrl(BASE, '')).toBe(BASE);
  });
  it('ignora parâmetros fora da lista e valores vazios', () => {
    expect(buildCheckoutUrl(BASE, '?fbclid=x&gclid=y&utm_source=&utm_medium=cpc'))
      .toBe(`${BASE}?utm_medium=cpc`);
  });
  it('mantém o que já existe no link da Kiwify', () => {
    expect(buildCheckoutUrl(`${BASE}?coupon=LANCA`, '?utm_source=fb'))
      .toBe(`${BASE}?coupon=LANCA&utm_source=fb`);
  });
  it('o valor da página substitui o mesmo parâmetro fixo no link', () => {
    expect(buildCheckoutUrl(`${BASE}?utm_source=padrao`, '?utm_source=fb'))
      .toBe(`${BASE}?utm_source=fb`);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar** — `npm test -- tests/checkout-link.test.ts` → FAIL.
- [ ] **Step 3: Implementar `buildCheckoutUrl`** com `URL` e `URLSearchParams`; percorrer `TRACKING_PARAMS` na ordem e usar `searchParams.set`; devolver sem `?` quando não houver parâmetros.
- [ ] **Step 4: Rodar e ver passar** — 5 passed.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "feat: link do checkout com parâmetros de rastreio"`

---

### Task 3: Consentimento de cookies

**Files:**
- Create: `src/consent.ts`
- Test: `tests/consent.test.ts`

**Interfaces:**
- Produces: `type Consent = 'granted' | 'denied' | null`; `getConsent(storage: Storage): Consent`; `setConsent(storage: Storage, value: 'granted' | 'denied'): void`; `mountConsentBanner(root: HTMLElement, storage: Storage, onGranted: () => void): void`.
- O aviso é um `<div role="dialog" data-consent>` com o texto “Usamos cookies para medir anúncios. Veja a Política de Privacidade.” (link para `/privacidade.html`) e botões `data-consent-accept` (“Aceitar”) e `data-consent-reject` (“Recusar”).

- [ ] **Step 1: Escrever o teste que falha**

```ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getConsent, setConsent, mountConsentBanner } from '../src/consent';

beforeEach(() => { localStorage.clear(); document.body.innerHTML = ''; });

describe('consentimento', () => {
  it('sem escolha devolve null; valor inválido também', () => {
    expect(getConsent(localStorage)).toBeNull();
    localStorage.setItem('muse_consent_v1', 'talvez');
    expect(getConsent(localStorage)).toBeNull();
  });
  it('aceitar grava, fecha o aviso e chama onGranted uma vez', () => {
    const onGranted = vi.fn();
    mountConsentBanner(document.body, localStorage, onGranted);
    (document.querySelector('[data-consent-accept]') as HTMLButtonElement).click();
    expect(getConsent(localStorage)).toBe('granted');
    expect(document.querySelector('[data-consent]')).toBeNull();
    expect(onGranted).toHaveBeenCalledTimes(1);
  });
  it('recusar grava e não chama onGranted', () => {
    const onGranted = vi.fn();
    mountConsentBanner(document.body, localStorage, onGranted);
    (document.querySelector('[data-consent-reject]') as HTMLButtonElement).click();
    expect(getConsent(localStorage)).toBe('denied');
    expect(onGranted).not.toHaveBeenCalled();
  });
  it('quem já recusou não vê o aviso nem carrega nada', () => {
    setConsent(localStorage, 'denied');
    const onGranted = vi.fn();
    mountConsentBanner(document.body, localStorage, onGranted);
    expect(document.querySelector('[data-consent]')).toBeNull();
    expect(onGranted).not.toHaveBeenCalled();
  });
  it('quem já aceitou não vê o aviso e carrega direto', () => {
    setConsent(localStorage, 'granted');
    const onGranted = vi.fn();
    mountConsentBanner(document.body, localStorage, onGranted);
    expect(document.querySelector('[data-consent]')).toBeNull();
    expect(onGranted).toHaveBeenCalledTimes(1);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar** — FAIL.
- [ ] **Step 3: Implementar `src/consent.ts`** conforme as interfaces.
- [ ] **Step 4: Rodar e ver passar** — 5 passed.
- [ ] **Step 5: Commit** — `feat: aviso de cookies com consentimento`.

---

### Task 4: Pixel da Meta

**Files:**
- Create: `src/pixel.ts`
- Test: `tests/pixel.test.ts`

**Interfaces:**
- Produces: `type PixelWindow = Window & { fbq?: (...args: unknown[]) => void }`; `loadPixel(pixelId: string, win: PixelWindow, doc: Document): void`; `track(event: 'ViewContent' | 'InitiateCheckout', win: PixelWindow, params?: Record<string, unknown>): void`.
- `loadPixel` usa o snippet base padrão da Meta (cria a fila `fbq`, injeta `https://connect.facebook.net/en_US/fbevents.js` com `async`), chama `fbq('init', pixelId)` e `fbq('track', 'PageView')`. Chamar duas vezes não injeta o script de novo.

- [ ] **Step 1: Escrever o teste que falha**

```ts
import { describe, it, expect, beforeEach } from 'vitest';
import { loadPixel, track, type PixelWindow } from '../src/pixel';

const scripts = () => document.querySelectorAll('script[src*="connect.facebook.net"]');

beforeEach(() => { document.head.innerHTML = ''; delete (window as PixelWindow).fbq; });

describe('pixel', () => {
  it('carrega uma vez e enfileira init + PageView', () => {
    loadPixel('123', window as PixelWindow, document);
    loadPixel('123', window as PixelWindow, document);
    expect(scripts()).toHaveLength(1);
    const queue = ((window as PixelWindow).fbq as unknown as { queue: unknown[][] }).queue;
    expect(queue.map(a => Array.from(a))).toEqual([['init', '123'], ['track', 'PageView']]);
  });
  it('track sem Pixel carregado não quebra', () => {
    expect(() => track('InitiateCheckout', window as PixelWindow, { value: 37, currency: 'BRL' })).not.toThrow();
    expect(scripts()).toHaveLength(0);
  });
  it('track envia evento com parâmetros', () => {
    loadPixel('123', window as PixelWindow, document);
    track('InitiateCheckout', window as PixelWindow, { value: 37, currency: 'BRL' });
    const queue = ((window as PixelWindow).fbq as unknown as { queue: unknown[][] }).queue;
    expect(Array.from(queue.at(-1)!)).toEqual(['track', 'InitiateCheckout', { value: 37, currency: 'BRL' }]);
  });
});
```

- [ ] **Step 2: Rodar e ver falhar** — FAIL.
- [ ] **Step 3: Implementar `src/pixel.ts`** conforme as interfaces.
- [ ] **Step 4: Rodar e ver passar** — 3 passed.
- [ ] **Step 5: Commit** — `feat: Pixel da Meta com fila e eventos`.

---

### Task 5: Página de vendas (estrutura e visual parado)

A página fica completa e bonita **sem animação**; a Task 6 só acrescenta movimento por cima.

**Files:**
- Create: `index.html`, `src/styles.css`, `src/main.ts`, `src/demo-script.ts`, `public/og.png` (1200×630, título do curso sobre o fundo escuro com a aurora)
- Test: `tests/page.test.ts`, `tests/demo-script.test.ts`

**Interfaces:**
- Consumes: `readConfig` (Task 1), `buildCheckoutUrl` (Task 2), `mountConsentBanner` (Task 3), `loadPixel` e `track` (Task 4).
- Produces: todo botão de compra é `<a data-cta href="#oferta">`; `main.ts` troca o `href` pelo link do checkout. Seções com `id`: `topo`, `video`, `beneficios`, `para-quem`, `modulos`, `bonus`, `oferta`, `faq`. Rodapé `<footer>` com o aviso e links para `/privacidade.html` e `/termos.html`.
- Textos: os da spec, seção “O que a etapa 1 entrega”, item 1. Benefícios e módulos copiados da seção 2 do PDF. FAQ com respostas curtas e verdadeiras (o Muse é gratuito com limite de uso; acesso pela área de membros da Kiwify por e-mail; aulas novas quando a Meta liberar recursos no Brasil; garantia de 7 dias pela Kiwify).
- `<head>`: `lang="pt-BR"`, `title` “Muse na Prática — curso independente”, `meta description`, Open Graph com `og.png`, viewport, `<meta name="theme-color" content="#07060F">`.
- Visual (spec, “Direção visual e animação”): aurora em `#topo` com 3 `<span class="aurora__blob">` dentro de `<div class="aurora" aria-hidden="true">`; no `h1`, `<span class="h1-glow">IA da Meta</span>` com texto em degradê (`background-clip: text`); cartões com a classe `glass`; celular em `<div class="phone" aria-label="Exemplo de conversa com o Muse">` contendo `.phone__prompt`, `.phone__typing` e `.phone__results` com 3 `.result-card`, mais `.phone__savings` e um `<button class="phone__toggle" type="button" aria-label="Pausar demonstração" hidden>` (a Task 6 mostra o botão); legenda `<p class="phone__caption">Exemplo ilustrativo</p>`; módulos como `<ol class="timeline">` com `<span class="timeline__progress">`; preço em `<span data-price="37">R$ 37</span>`; barra fixa `<div class="sticky-cta" hidden>` com o preço e um `[data-cta]`.
- Ganchos para as animações (sem efeito visual nesta tarefa): `data-reveal` em etiqueta, subtítulo, botão e celular do topo; `data-batch` nos cartões de benefícios e “para quem é”.
- `src/demo-script.ts` exporta `type DemoScript = { prompt: string; results: { store: string; product: string; price: string }[]; savings: string }` e `DEMO_SCRIPT: DemoScript` (pedido “Ache a air fryer de 5 L mais barata com entrega até sexta”, 3 resultados com lojas genéricas “Loja A/B/C”, economia “R$ 140”). `main.ts` preenche o celular a partir dele.

- [ ] **Step 1: Escrever o teste que falha**

```ts
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const doc = new DOMParser().parseFromString(html, 'text/html');
const BANNED = ['oficial', 'parceiro meta', 'parceira da meta', 'meta partner',
  'certificado pela meta', 'ganhe r$', 'renda extra garantida', 'prospecta sozinho'];

describe('index.html', () => {
  it('tem as seções na ordem', () => {
    const ids = [...doc.querySelectorAll('main > section')].map(s => s.id);
    expect(ids).toEqual(['topo', 'video', 'beneficios', 'para-quem', 'modulos', 'bonus', 'oferta', 'faq']);
  });
  it('tem 8 benefícios, 9 itens de módulo e 6 perguntas', () => {
    expect(doc.querySelectorAll('#beneficios li')).toHaveLength(8);
    expect(doc.querySelectorAll('#modulos li')).toHaveLength(9);
    expect(doc.querySelectorAll('#faq details')).toHaveLength(6);
  });
  it('bloco de vídeo tem vídeo ou o aviso provisório', () => {
    const video = doc.querySelector('#video')!;
    expect(video.querySelector('video, iframe') !== null || video.textContent!.includes('Vídeo em breve')).toBe(true);
  });
  it('botão de compra no topo e na oferta', () => {
    expect(doc.querySelector('#topo [data-cta]')).not.toBeNull();
    expect(doc.querySelector('#oferta [data-cta]')).not.toBeNull();
    expect(doc.querySelector('#oferta')!.textContent).toContain('R$ 37');
    expect(doc.querySelector('#oferta')!.textContent).toContain('Garantia de 7 dias');
  });
  it('rodapé com aviso exato e links legais', () => {
    const footer = doc.querySelector('footer')!;
    expect(footer.textContent).toContain('E-book independente, sem vínculo com a Meta. Muse é marca da Meta Platforms.');
    expect(footer.querySelector('a[href="/privacidade.html"]')).not.toBeNull();
    expect(footer.querySelector('a[href="/termos.html"]')).not.toBeNull();
  });
  it('não usa termos proibidos', () => {
    const text = html.toLowerCase();
    for (const term of BANNED) expect(text, term).not.toContain(term);
  });
  it('título nunca começa escondido', () => {
    const h1 = doc.querySelector('#topo h1')!;
    expect(h1.hasAttribute('data-reveal')).toBe(false);
    expect(h1.querySelector('.h1-glow')!.textContent).toBe('IA da Meta');
  });
  it('celular com legenda de exemplo e barra fixa com botão', () => {
    expect(doc.querySelectorAll('.phone .result-card')).toHaveLength(3);
    expect(doc.querySelector('.phone__caption')!.textContent).toBe('Exemplo ilustrativo');
    expect(doc.querySelector('.sticky-cta [data-cta]')).not.toBeNull();
  });
  it('ícones sem emoji e decorativos escondidos do leitor de tela', () => {
    expect(html).not.toMatch(/\p{Extended_Pictographic}/u);
    const icons = [...doc.querySelectorAll('#beneficios svg')];
    expect(icons).toHaveLength(8);
    for (const svg of icons) expect(svg.getAttribute('aria-hidden')).toBe('true');
  });
});
```

`tests/demo-script.test.ts`: `DEMO_SCRIPT.results` tem 3 itens com `price` no formato `/^R\$ \d{1,3}(\.\d{3})*,\d{2}$/`; nenhum texto do roteiro contém termos proibidos nem os nomes `Magalu`, `Shopee`, `Carrefour` (a loja real só entra quando houver gravação real).

- [ ] **Step 2: Rodar e ver falhar** — `npm test -- tests/page.test.ts` → FAIL.
- [ ] **Step 3: Escrever `index.html`, `src/styles.css` e `src/demo-script.ts`** — uma coluna no celular; no desktop (≥ 960 px) o topo vira duas colunas (texto | celular) e o resto fica com no máximo 1080 px. Botão de compra com altura ≥ 48 px, degradê `--accent` → `--accent-2` e sombra de brilho. Aurora e grade só com CSS (`radial-gradient` com `filter: blur` **fixo**). Reservar altura do celular e do vídeo para não haver CLS.
- [ ] **Step 4: Escrever `src/main.ts`** — ao carregar: `readConfig(import.meta.env)`; para cada `[data-cta]`, `href = buildCheckoutUrl(checkoutUrl, location.search)`; `mountConsentBanner(document.body, localStorage, () => { if (pixelId) { loadPixel(pixelId, window, document); track('ViewContent', window); } })`; no clique de `[data-cta]`, `track('InitiateCheckout', window, { value: 37, currency: 'BRL' })` sem impedir a navegação.
- [ ] **Step 5: Rodar todos os testes** — `npm test` → todos passam.
- [ ] **Step 6: Verificar no navegador** — `.env` com um link Kiwify de teste, `npm run dev`, abrir `http://localhost:5173/?utm_source=fb&utm_campaign=t1` com a skill `browser-automation`, em 360×800 e 1280×800:
  - sem rolagem horizontal (`document.documentElement.scrollWidth <= innerWidth`);
  - botão do topo visível sem rolar no 360×800;
  - `href` dos botões termina em `?utm_source=fb&utm_campaign=t1`;
  - antes de aceitar cookies, nenhuma requisição para `connect.facebook.net`; depois de aceitar, há requisição;
  - nenhum erro no console;
  - tirar screenshots do topo nas duas larguras e conferir o visual com a spec (fundo escuro, aurora, degradê no “IA da Meta”, celular com 3 resultados).
- [ ] **Step 7: Commit** — `feat: página de vendas do Muse na Prática`.

---

### Task 6: Animações com GSAP

**Files:**
- Create: `src/motion/gate.ts`, `src/motion/hero.ts`, `src/motion/phone-demo.ts`, `src/motion/scroll.ts`, `src/motion/offer.ts`, `src/motion/sticky-cta.ts`, `src/motion/index.ts`
- Modify: `index.html` (script inline no `<head>`), `src/styles.css`, `src/main.ts`
- Test: `tests/motion-gate.test.ts`, `tests/sticky-cta.test.ts`

**Interfaces:**
- Consumes: classes e atributos da Task 5; `DEMO_SCRIPT` (Task 5).
- Produces:
  - `gate.ts`: `shouldAnimate(win: Window): boolean` (falso com `prefers-reduced-motion: reduce`); `markMotionReady(doc: Document): void` (põe `window.__motionReady = true`).
  - `index.ts`: `initMotion(win: Window, doc: Document): void` — se `shouldAnimate` for falso, remove a classe `motion` do `<html>` e retorna; senão registra `ScrollTrigger` e `TextPlugin`, cria tudo dentro de um `gsap.matchMedia()` com `(prefers-reduced-motion: no-preference)`, chama `markMotionReady` e, depois de `document.fonts.ready`, `ScrollTrigger.refresh()`.
  - `hero.ts`: `heroIntro(): gsap.core.Timeline` — `[data-reveal]` do topo de `autoAlpha: 0, y: 24` para visível, `stagger: 0.12`, `ease: 'power3.out'`, total ≤ 1,2 s; aurora em loop (`x`/`y`/`scale` das 3 manchas, `yoyo`, `repeat: -1`, 12–18 s cada, `ease: 'sine.inOut'`); brilho do `.h1-glow` animando `backgroundPosition` em loop de 4 s.
  - `phone-demo.ts`: `phoneDemo(root: HTMLElement, script: DemoScript): gsap.core.Timeline` — digita `script.prompt` com TextPlugin (~0,03 s por caractere), mostra `.phone__typing` por 0,9 s, entra com os 3 `.result-card` (`y: 16`, `stagger: 0.15`), mostra `.phone__savings`, espera 2,5 s, apaga e recomeça (`repeat: -1`). Pausa quando o celular sai da tela (`ScrollTrigger` com `onToggle`). Mostra o `.phone__toggle`; o clique alterna pausa/continua e troca o `aria-label` entre “Pausar demonstração” e “Continuar demonstração”. Exporta também `showFinalState(root: HTMLElement, script: DemoScript): void` (preenche pedido, resultados e economia sem animar), usada quando não há animação.
  - `scroll.ts`: `scrollReveals(isDesktop: boolean): void` — `ScrollTrigger.batch('[data-batch]', { start: 'top 85%' })` com `autoAlpha`/`y: 40`, `stagger: 0.08`, sem repetir; `.timeline__progress` com `scaleY` 0 → 1, `transformOrigin: 'top'`, `ease: 'none'`, `scrub: 1`, `start: 'top 70%'`, `end: 'bottom 60%'`; cada `li` da timeline ganha a classe `is-active` quando a linha passa por ele; se `isDesktop`, brilho de borda que segue o mouse nos `.glass` via variáveis CSS `--mx`/`--my` com `gsap.quickTo`.
  - `offer.ts`: `offerMotion(): void` — `[data-price]` conta de 0 até o valor com `snap: { textContent: 1 }` e formato `R$ {n}`, uma vez, `start: 'top 75%'`; reflexo no botão da oferta (pseudo-elemento movido com `xPercent`, a cada 3 s) e brilho pulsando (`scale` 1 → 1.03, `yoyo`).
  - `sticky-cta.ts`: `stickyCtaVisible(heroCtaVisible: boolean, offerVisible: boolean): boolean` (pura: `!heroCtaVisible && !offerVisible`) e `mountStickyCta(doc: Document): void` com dois `IntersectionObserver` — funciona **mesmo sem animação** (é chamado por `main.ts`, não por `initMotion`), aparece só abaixo de 768 px.
- Script inline no `<head>` (antes do CSS): se `matchMedia('(prefers-reduced-motion: reduce)')` não casar, adiciona a classe `motion` ao `<html>` e agenda `setTimeout(() => { if (!window.__motionReady) document.documentElement.classList.remove('motion') }, 2500)`. CSS: `.motion [data-reveal], .motion [data-batch] { visibility: hidden }` — o GSAP revela com `autoAlpha`.

- [ ] **Step 1: Escrever os testes que falham**

```ts
// tests/motion-gate.test.ts
import { describe, it, expect, vi } from 'vitest';
import { shouldAnimate, markMotionReady } from '../src/motion/gate';

const winWith = (reduce: boolean) =>
  ({ matchMedia: vi.fn().mockReturnValue({ matches: reduce }) } as unknown as Window);

describe('gate', () => {
  it('não anima com movimento reduzido', () => { expect(shouldAnimate(winWith(true))).toBe(false); });
  it('anima sem preferência', () => { expect(shouldAnimate(winWith(false))).toBe(true); });
  it('marca pronto', () => {
    markMotionReady(document);
    expect((window as unknown as { __motionReady?: boolean }).__motionReady).toBe(true);
  });
});

// tests/sticky-cta.test.ts
import { describe, it, expect } from 'vitest';
import { stickyCtaVisible } from '../src/motion/sticky-cta';
describe('barra fixa', () => {
  it.each([[true, false, false], [false, false, true], [false, true, false], [true, true, false]])(
    'topo=%s oferta=%s → %s', (hero, offer, expected) => {
      expect(stickyCtaVisible(hero, offer)).toBe(expected);
    });
});
```

- [ ] **Step 2: Rodar e ver falhar** — `npm test -- tests/motion-gate.test.ts tests/sticky-cta.test.ts` → FAIL.
- [ ] **Step 3: Implementar `gate.ts` e `sticky-cta.ts`** e ligar `mountStickyCta(document)` em `main.ts`.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Implementar `hero.ts`, `phone-demo.ts`, `scroll.ts`, `offer.ts`, `index.ts`**, o script inline e o CSS `.motion`; em `main.ts`, carregar as animações com `import('./motion')` dinâmico **depois** de ligar os botões de compra, para o checkout nunca depender delas. `markers` só quando `import.meta.env.DEV`.
- [ ] **Step 6: Rodar todos os testes** — `npm test` → todos passam.
- [ ] **Step 7: Verificar no navegador** (skill `browser-automation`, `npm run dev`, 360×800 e 1280×800):
  - screenshots do topo em 0,3 s, 1,5 s e 5 s: elementos entrando, celular digitando e depois mostrando resultados;
  - rolar até o fim: todos os `[data-reveal]` e `[data-batch]` com `opacity` 1 e `visibility` visível; linha da timeline cheia; preço mostrando “R$ 37”;
  - no 360×800, a barra fixa aparece depois do topo e some na oferta;
  - com `colorScheme`/emulação de `prefers-reduced-motion: reduce` (via `javascript_tool` com `matchMedia` ou flag do Chrome): nada se move e tudo está visível;
  - bloquear o arquivo `motion` (ou forçar erro no `import`): após 2,5 s todo o conteúdo está visível e os botões levam ao checkout;
  - botão Pausar para a conversa e Continuar retoma; navegando só com Tab, todo botão e link mostra o anel de foco;
  - nenhum erro no console.
- [ ] **Step 8: Medir desempenho** — `npm run build && npx vite preview --port 4173` e `npx lighthouse http://localhost:4173 --preset=perf --form-factor=mobile --screenEmulation.mobile --output=json --output-path=./lighthouse.json --quiet --chrome-flags="--headless"`. Passa com Desempenho ≥ 85, LCP ≤ 2,5 s, CLS ≤ 0,1. Conferir o tamanho gzip do JS no resumo do `vite build` (≤ 90 KB somados). Se falhar, reduzir: menos manchas na aurora no celular, `will-change` só durante a animação, carregar `phone-demo` só quando o celular estiver visível. `lighthouse.json` no `.gitignore`.
- [ ] **Step 9: Commit** — `feat: animações GSAP da landing page`.

---

### Task 7: Política de Privacidade e Termos de Uso

**Files:**
- Create: `privacidade.html`, `termos.html`
- Modify: `tests/page.test.ts` (novo `describe`)

- [ ] **Step 1: Escrever o teste que falha** — para cada arquivo: tem `<h1>`, contém o aviso exato do rodapé, contém um link para `/` e não contém termos proibidos. `privacidade.html` deve conter `Pixel da Meta`, `Kiwify`, `LGPD` e um e-mail de contato no formato `contato@` (o domínio entra na Task 8).
- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Escrever as duas páginas** com o mesmo CSS. Privacidade: que dados são coletados (cookies do Pixel, só com consentimento), que a compra e os dados de pagamento ficam com a Kiwify, direitos da LGPD e como pedir exclusão. Termos: curso independente, sem vínculo com a Meta; conteúdo pode mudar conforme a Meta atualizar o Muse; garantia de 7 dias pela Kiwify; sem promessa de resultado financeiro.
- [ ] **Step 4: Rodar e ver passar** — `npm test`.
- [ ] **Step 5: Commit** — `feat: páginas de privacidade e termos`.

> Estes textos são um modelo. Recomenda-se revisão por um advogado antes de escalar os anúncios.

---

### Task 8: Kiwify e publicação na Netlify

Esta tarefa é feita no painel da Kiwify e na Netlify. O dono do produto entra nas contas e aprova cada passo; o agente orienta e confere.

**Files:**
- Create: `netlify.toml` (`build.command = "npm run build"`, `publish = "dist"`, `NODE_VERSION = "20"`)

- [ ] **Step 1: Produto na Kiwify** — curso “Muse na Prática”, R$ 37, garantia de 7 dias, área de membros com pelo menos a aula 0 publicada. Anotar o link `https://pay.kiwify.com.br/...`.
- [ ] **Step 2: Order bump** — “Pack com 100 pedidos prontos”, R$ 17, marcado no checkout do produto principal.
- [ ] **Step 3: Upsell de 1 clique** — “Muse para quem vende”, R$ 67, mostrado depois da compra; downsell “Módulo de prospecção”, R$ 37, se recusar.
- [ ] **Step 4: Pixel na Kiwify** — mesmo Pixel ID da página, com token da API de Conversões gerado no Gerenciador de Eventos. Conferir que a Kiwify envia `Purchase` com valor.
- [ ] **Step 5: Deploy** — criar o site na Netlify ligado ao repositório (ou deploy manual da pasta `dist`), configurar `VITE_KIWIFY_CHECKOUT_URL` e `VITE_META_PIXEL_ID` nas variáveis de ambiente, publicar. Domínio próprio e e-mail `contato@` atualizados em `privacidade.html`, se houver.
- [ ] **Step 6: Verificar no ar** — repetir as checagens da Task 5, Step 6 e da Task 6, Steps 7 e 8 na URL publicada; na ferramenta “Testar eventos” do Gerenciador de Eventos, ver `PageView`, `ViewContent` e `InitiateCheckout` chegando.
- [ ] **Step 7: Compra de teste ponta a ponta** — entrar pela URL `.../?utm_source=teste&utm_campaign=etapa1`, comprar com PIX aceitando o bump, aceitar o upsell, conferir: acesso chegou por e-mail, área de membros abre, venda aparece na Kiwify com a UTM `teste`, `Purchase` aparece no Gerenciador de Eventos. Reembolsar a compra pela Kiwify.
- [ ] **Step 8: Commit** — `chore: configuração de deploy na Netlify`.

---

### Task 9: Avatar na página (depende do avatar criado na etapa 3)

Só começa quando existirem: o nome do avatar, 3 imagens dele com fundo transparente (topo, oferta, rosto para o vídeo) e o vídeo da página. Spec: seção “Avatar na página”.

**Files:**
- Create: `public/avatar/hero.webp`, `public/avatar/offer.webp`, `public/video/apresentacao.mp4` (+ `.vtt` de legendas), `src/motion/avatar.ts`
- Modify: `index.html`, `src/styles.css`, `src/motion/index.ts`, `docs/superpowers/plans/contrato-dom.md`
- Test: `tests/page.test.ts`, `tests/motion-init.test.ts`

**Interfaces:**
- HTML: `<figure class="avatar avatar--hero" data-reveal>` com `<img src="/avatar/hero.webp" alt="[Nome], apresentador virtual do curso" width height>` e `<p class="avatar__bubble">`; `<p class="avatar__disclosure">[Nome] é um apresentador virtual criado com IA.</p>`; na oferta, `<figure class="avatar avatar--offer">`; em `#video`, `<video controls playsinline preload="metadata" poster>` com `<track kind="captions" srclang="pt-BR" default>`.
- `src/motion/avatar.ts`: `export const avatarIdle = (): void` — flutuação `y` ±6 px em 3 s `yoyo` e piscar do balão; chamado dentro do `matchMedia` de `initMotion`.

- [ ] **Step 1: Testes que falham** — em `page.test.ts`: existe `.avatar--hero img` com `alt`, `width` e `height`; o texto de `.avatar__disclosure` termina com “criado com IA.”; `#video video` tem `controls`, `playsinline`, sem `autoplay` com som, e um `track[kind="captions"]`; a página não contém “avatar do Muse” nem “Muse oficial”.
- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** HTML, CSS e `avatarIdle`; atualizar o contrato de DOM.
- [ ] **Step 4: Rodar todos os testes.**
- [ ] **Step 5: Verificar no navegador e repetir o Lighthouse** (mesmas metas da Task 6; o título continua sendo o LCP).
- [ ] **Step 6: Commit** — `feat: avatar guide on the landing page`.

---

### Task 10: Melhorias a partir da página de referência (depois da Task 6)

Spec: seção “Melhorias a partir da página de referência”. Começa só depois que a MUSE-T06B (ligação das animações) for integrada, porque mexe nos mesmos arquivos.

**Files:**
- Modify: `index.html`, `src/styles.css`, `src/main.ts`, `src/demo-script.ts`, `src/motion/phone-demo.ts`, `docs/superpowers/plans/contrato-dom.md`
- Create: `src/demo-tabs.ts`, `src/site-header.ts`
- Test: `tests/page.test.ts`, `tests/demo-script.test.ts`, `tests/demo-tabs.test.ts`, `tests/site-header.test.ts`

**Interfaces:**
- `src/demo-script.ts`: `export type DemoScenario = DemoScript & { id: 'compras' | 'viagem' | 'instagram' | 'negocio'; label: string; steps: string[] }` e `export const DEMO_SCENARIOS: DemoScenario[]` (4 itens, nessa ordem). `DEMO_SCRIPT` continua existindo e é igual a `DEMO_SCENARIOS[0]`.
- `src/demo-tabs.ts`: `export const mountDemoTabs = (root: HTMLElement, scenarios: DemoScenario[], onChange: (scenario: DemoScenario) => void): void` — abas `role="tab"` dentro de `role="tablist"`, `aria-selected`, setas ←/→ e Home/End trocam a aba, conteúdo do celular reescrito sem animação (a animação reage ao `onChange`).
- `src/site-header.ts`: `export const mountSiteHeader = (doc: Document): void` — adiciona `is-scrolled` ao `<header class="site-header">` depois de 24 px de rolagem (via `IntersectionObserver` num sentinela, sem listener de scroll).
- `src/motion/phone-demo.ts`: passa a aceitar trocar de cenário: `phoneDemo(root, scenario)` reinicia a timeline com o novo roteiro e anima as `steps`.

- [ ] **Step 1: Testes que falham**
  - `demo-script.test.ts`: 4 cenários com ids na ordem; cada um com 3 resultados em formato de preço, 4 etapas e sem termos proibidos/lojas reais; `DEMO_SCRIPT` igual ao primeiro.
  - `demo-tabs.test.ts`: renderiza 4 abas; clicar em “Viagem” marca `aria-selected="true"` só nela, escreve o pedido da viagem no celular e chama `onChange` uma vez; seta → na última aba volta à primeira.
  - `site-header.test.ts`: com `IntersectionObserver` simulado, o sentinela fora da tela põe `is-scrolled`; voltar tira.
  - `page.test.ts`: existe `header.site-header` com `[data-cta]` e as 4 âncoras; `#topo` mostra “R$ 37” e um link “Ver na prática” para `#demonstracao`; existe `#comparacao` com 2 colunas; `#entregas` com 4 cartões; `#oferta` tem 4 selos de confiança; existe `#chamada-final` com `[data-cta]`; `#faq details` tem 8 itens; nenhuma das expressões “comandos secretos”, “renda extra”, “funcionário digital”.
- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** dados, abas, cabeçalho, seções novas e CSS; atualizar o contrato de DOM e `phone-demo`.
- [ ] **Step 4: Rodar todos os testes.**
- [ ] **Step 5: Verificar no navegador** (375, 768, 1024, 1440 px): cabeçalho fixo sem cobrir âncoras (`scroll-margin-top`), abas por clique e teclado, celular troca de cenário e anima, sem rolagem horizontal, sem erro no console; repetir o Lighthouse (mesmas metas).
- [ ] **Step 6: Commit** — `feat: header, interactive demo tabs and offer upgrades`.
