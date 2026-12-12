# Muse na Prática — landing page

Landing page estática do curso "Muse na Prática" (infoproduto sobre o Muse, agente de IA da Meta). Venda e entrega na Cakto.

- Especificação: `docs/superpowers/specs/2026-12-08-etapa1-landing-checkout.md`
- Plano: `docs/superpowers/plans/2026-12-08-etapa1-landing-checkout.md` (leia a seção "Global Constraints" antes de qualquer tarefa)

## Stack

Vite + TypeScript estrito, sem framework. GSAP 3 para animações. Testes com Vitest + jsdom em `tests/`.

## Convenções

- Textos visíveis em português do Brasil; nomes no código em inglês.
- Funções como `export const nome = (...) => ...`; exports nomeados; `type` em vez de `interface`.
- Um módulo por responsabilidade em `src/`; animações só em `src/motion/`.
- Nunca usar logo, cores ou identidade visual da Meta/Muse, nem os termos proibidos listados no plano.

## Gates

```bash
npm run typecheck
npm test
npm run build
git diff --check
```
