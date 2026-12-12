# Tráfego pago e criativos — Plano de execução

> **Para quem executa:** cada tarefa tem um entregável que dá para conferir. As que acontecem em painéis (Kiwify, Netlify, Gerenciador de Negócios, Gerenciador de Anúncios) são feitas pelo dono das contas; o agente prepara arquivos, textos e criativos e confere o resultado. Passos com dinheiro, publicação ou criação de conta só com OK explícito do dono.

**Objetivo:** colocar no ar uma campanha de vendas no Meta Ads para o e-book "Muse na Prática" (R$ 37), com rastreamento confiável, 6 ângulos de criativo em teste e regras claras de corte e escala por 30 dias.

**Arquitetura:** página na Netlify (já pronta no repositório) → checkout Kiwify com order bump e upsell → Pixel + API de Conversões. Uma campanha de vendas com CBO, um conjunto aberto e um de interesses, criativos de vídeo curto e estáticos; remarketing separado a partir da semana 2. Decisões por número, a cada 3 dias.

**Ferramentas:** Kiwify, Netlify, Meta Business Suite (Gerenciador de Negócios, Gerenciador de Eventos, Gerenciador de Anúncios), app do Muse/Meta AI no celular, CapCut (edição), geração de imagens do Codex (estáticos), este repositório (`ebook/`, `index.html`).

**Base:** `Muse-Infoproduto-Plano-Trafego.pdf` (plano de 30 dias original), `docs/superpowers/specs/2026-12-08-etapa1-landing-checkout.md` e a memória do projeto: o produto é **e-book em PDF**, não curso em vídeo.

## Regras globais

- Produto: e-book "Muse na Prática", **R$ 37**, pagamento único, garantia de 7 dias. Order bump: "Pack com 100 pedidos prontos", R$ 17. Upsell de 1 clique: e-book "Muse para quem vende", R$ 67; downsell: "Prospecção no Instagram", R$ 37.
- Nunca usar nos anúncios, na página ou no nome dos perfis: oficial, parceiro/parceira da Meta, Meta Partner, certificado pela Meta, "curso da Meta", ganhe R$, renda extra, funcionário digital, prospecta sozinho, comandos secretos, aulas, curso em vídeo, assistir.
- Nada de logotipo, cores ou interface falsa da Meta. Gravação de tela do app real é permitida; o personagem do Muse aparece sempre com a legenda "representação ilustrativa criada com IA".
- Só resultados testados e gravados por você. Valores em tela que forem exemplo levam "exemplo ilustrativo".
- Página do Facebook, perfil do Instagram e conta de anúncios com nome próprio, sem "Muse" nem "Meta" no nome (ex.: "Na Prática com IA"). O nome do e-book continua "Muse na Prática" dentro dos anúncios.
- Padrão de UTM: `utm_source=meta&utm_medium=paid&utm_campaign=<campanha>&utm_content=<criativo>&utm_term=<conjunto>`. A página já repassa esses parâmetros para a Kiwify (`src/checkout-link.ts`).
- Moeda e metas: preço médio por cliente estimado **R$ 48,80** (R$ 37 + 30% de bump × R$ 17 + 10% de upsell × R$ 67). Taxas Kiwify ~10%. **CPA de empate ≈ R$ 44. CPA alvo R$ 20–28.**
- Orçamento de teste sugerido: **R$ 50/dia** na campanha de vendas (ajustável; o plano escala por proporção).

## Pontos de atenção na revisão

1. Compra de teste sem `Purchase` no Gerenciador de Eventos: a campanha otimiza no escuro. Nada vai ao ar sem a Tarefa 2 verde.
2. Anúncio reprovado por "marca da Meta": ter na fila versões sem "IA da Meta" no texto (só "Muse") e sem o personagem do Muse.
3. Link do anúncio sem UTM ou com UTM errada: as vendas aparecem sem origem na Kiwify. Conferir 1 clique de cada anúncio antes de ligar.
4. Pedido mostrado no criativo que não funciona no Muse brasileiro: reclamação e reembolso. Todo pedido usado em anúncio vem da Tarefa 3.
5. Mudança diária na campanha: reinicia o aprendizado. Só mexer nos dias de revisão (Tarefa 7).

---

### Tarefa 1: Pendências do produto antes do tráfego

**Arquivos:** `privacidade.html`, `termos.html`, `docs/superpowers/plans/2026-12-08-etapa1-landing-checkout.md` (Task 8), `ebook/ebook.html`

- [ ] **Passo 1:** trocar `contato@exemplo.com.br` pelo e-mail real em `privacidade.html` e `termos.html`; rodar `npm test` (55 testes passando).
- [ ] **Passo 2:** atualizar a Task 8 do plano da etapa 1 para e-book: na Kiwify o produto é "Muse na Prática — e-book", entrega do arquivo `ebook/Muse-na-Pratica-ebook.pdf` (área de membros com o PDF para download ou envio por e-mail); remover "aula 0 publicada".
- [ ] **Passo 3:** produzir o PDF do order bump (100 pedidos, por categoria) e do upsell "Muse para quem vende", no mesmo molde de `ebook/` (`node ebook/build.mjs`). Sem esses arquivos, desligar bump e upsell na Kiwify.
- [ ] **Passo 4:** commit `chore: contato real e entregáveis do funil`.

### Tarefa 2: Checkout, publicação e rastreamento (Task 8 da etapa 1)

Executar a Task 8 do plano da etapa 1 já com o ajuste do Passo 2 acima. Entregável: página publicada na Netlify com domínio, checkout Kiwify com bump e upsell, Pixel + API de Conversões.

- [ ] **Passo 1:** domínio verificado no Gerenciador de Negócios; Pixel criado; token da API de Conversões gerado e colado na Kiwify.
- [ ] **Passo 2:** variáveis `VITE_KIWIFY_CHECKOUT_URL` e `VITE_META_PIXEL_ID` na Netlify; deploy.
- [ ] **Passo 3:** "Testar eventos": aceitar cookies na página e ver `PageView`, `ViewContent` e `InitiateCheckout` (valor 37, BRL).
- [ ] **Passo 4:** compra de teste por `/?utm_source=teste&utm_campaign=lancamento-teste` com PIX, aceitando bump e upsell. Conferir: e-book chegou por e-mail, venda com UTM `teste` na Kiwify, `Purchase` com valor no Gerenciador de Eventos. Reembolsar.
- [ ] **Passo 5:** priorização de eventos: `Purchase` como evento principal do domínio.

### Tarefa 3: Banco de provas (gravações reais do Muse)

Entregável: pasta `criativos/provas/` (fora do git, no seu computador ou Drive) com 8 gravações de tela verticais do app real, cada uma com o pedido, a resposta completa e nenhum dado pessoal visível.

- [ ] **Passo 1:** gravar, no seu celular, os modelos 01, 05, 09, 13, 14, 17, 18 e 20 do capítulo 2 do e-book, com seus dados reais (CEP, cidade, perfil).
- [ ] **Passo 2:** anotar para cada gravação: o pedido exato, o resultado (ex.: diferença de preço encontrada), duração e se funcionou de primeira. O que não funcionar sai do e-book e dos criativos.
- [ ] **Passo 3:** tirar 6 prints limpos de respostas (para estáticos e carrosséis), cobrindo nomes e dados pessoais.

### Tarefa 4: Produção dos criativos

Entregável: 6 vídeos 9:16 (15–30 s) + 3 estáticos 1:1/4:5 + 1 carrossel, nomeados `C01`…`C10`, com legendas queimadas no vídeo e capa.

Estrutura de todo vídeo: **0–3 s gancho** (texto grande na tela + fala) → **3–20 s prova** (gravação real do Muse) → **20–30 s oferta** (e-book na tela, "R$ 37, pagamento único", "link aqui embaixo").

| ID | Ângulo | Gancho (3 primeiros segundos) | Prova | Formato |
|---|---|---|---|---|
| C01 | Economia | "Pedi para a IA achar a mesma air fryer mais barata. Olha a diferença." | Gravação do modelo 01 com a tabela de preços | Vídeo, você narrando sobre a tela |
| C02 | Curiosidade | "A Meta colocou uma IA que pesquisa preços por você, e quase ninguém sabe usar." | 3 cortes rápidos: compras, viagem, Instagram | Vídeo, texto na tela + guia 3D apresentando |
| C03 | Viagem | "Montei uma viagem de 4 dias com R$ 3.000 em uma mensagem." | Modelo 05 com o roteiro e a tabela de custos | Vídeo, gravação de tela |
| C04 | Instagram | "Descobri quem não me segue de volta sem baixar nenhum app estranho." | Pedido do capítulo 6 (com dados borrados) | Vídeo, reação + tela |
| C05 | Quem vende | "Uso a IA para preparar a mensagem e eu mesmo mando. Assim:" | Modelos 17 e 18 | Vídeo, você falando para a câmera |
| C06 | Erro comum | "Você pede 'quero uma air fryer' e a IA te devolve qualquer coisa. Faz assim:" | Pedido vago × pedido com a fórmula de 4 partes | Vídeo, tela dividida |
| C07 | Fórmula | Estático: "A fórmula de 4 partes que deixa a IA da Meta 10× mais útil" | Os 4 blocos: objetivo, limite, prazo, preferências | Estático 4:5 |
| C08 | O que vem no e-book | Estático: capa do e-book + "9 capítulos · 20 pedidos prontos · R$ 37" | Mock da capa (gerar com Codex a partir de `ebook/`) | Estático 1:1 |
| C09 | Personagens | Estático: guia + personagem do Muse — "Ele ensina. O Muse faz." | Legenda de representação ilustrativa | Estático 4:5 (só se aprovado na política, ver Ponto 2) |
| C10 | Carrossel | Slide 1: "5 pedidos para fazer hoje no Muse" | 1 pedido por slide (modelos 01, 05, 09, 14, 20) + slide final com o e-book | Carrossel 1:1 |

- [ ] **Passo 1:** roteiro de cada vídeo em `criativos/roteiros.md` (fala, texto na tela, cortes), usando só provas da Tarefa 3.
- [ ] **Passo 2:** gravar C01–C06 e editar no CapCut (legenda automática revisada, música baixa sem direito autoral).
- [ ] **Passo 3:** produzir C07–C10 (Codex gera as artes a partir das imagens de `public/img/`; textos por cima em HTML/Canva, nunca dentro da imagem gerada).
- [ ] **Passo 4:** checar cada peça contra as Regras globais (termos proibidos, legenda do personagem, "exemplo ilustrativo").

### Tarefa 5: Textos dos anúncios

Entregável: `criativos/textos.md` com 3 textos principais, 5 títulos e 2 descrições, todos sem termos proibidos.

Textos principais (adaptar a cada ângulo):

1. **Direto:** "O Muse, a nova IA da Meta, já compara preços, monta viagens e organiza a sua rotina no Brasil. O que falta é saber pedir. No e-book Muse na Prática você aprende a fórmula de 4 partes e leva 20 pedidos prontos para copiar. R$ 37, pagamento único, garantia de 7 dias."
2. **História:** "Eu pedia 'quero uma air fryer' e recebia qualquer coisa. Quando passei a dizer o limite de preço, o prazo e o que importava, a IA me mostrou 3 lojas lado a lado, com frete. É isso que eu ensino no e-book Muse na Prática."
3. **Para quem vende:** "Use a IA para pesquisar o seu cliente e preparar as mensagens, e envie você mesmo. Sem robô, sem risco para a sua conta. Capítulo bônus no e-book Muse na Prática, R$ 37."


**Títulos:**

- "Aprenda a pedir as coisas certas ao Muse"
- "20 pedidos prontos para o Muse"
- "Pague menos usando a nova IA"
- "E-book Muse na Prática · R$ 37"
- "Faça a IA trabalhar por você"

**Descrições:** "Pagamento único · garantia de 7 dias" e "PDF para ler no celular".

Variante sem "Meta" no texto para cada um (Ponto de atenção 2).

### Tarefa 6: Montagem das campanhas

Entregável: campanhas criadas em rascunho, revisadas por você e publicadas.

| Campanha | Objetivo | Orçamento | Conjuntos | Criativos |
|---|---|---|---|---|
| `VND-TESTE` | Vendas, otimizar para Compra | R$ 50/dia (CBO) | `ABERTO`: Brasil, 22–55, sem interesses · `INTERESSES`: IA, ChatGPT, tecnologia, empreendedorismo, marketing digital, Instagram para negócios, viagens econômicas, promoções | C01–C06 nos dois conjuntos |
| `VND-REMARKETING` (a partir do dia 8) | Vendas | 10–15% da verba | Visitou a página 7 dias, iniciou checkout e não comprou, assistiu 50% dos vídeos | C07, C08, C10 + o melhor vídeo |

- [ ] **Passo 1:** posicionamentos Advantage+; excluir compradores (público personalizado da Kiwify/Purchase 180 dias).
- [ ] **Passo 2:** URL de cada anúncio com a UTM do padrão (`utm_content=C01` etc.); clicar em cada pré-visualização e conferir que a UTM chega na Kiwify.
- [ ] **Passo 3:** publicar `VND-TESTE` (com OK do dono, é gasto real).

### Tarefa 7: Rotina de 30 dias

Revisão nos dias 3, 6, 9, 12… (nunca mexer entre revisões). Critério mínimo para julgar um criativo: 3 dias e 1.000 impressões.

| Sinal | Leitura | Ação |
|---|---|---|
| CTR do link < 0,8% | Gancho fraco | Trocar os 3 primeiros segundos; manter a prova |
| CTR bom, poucas vendas | Página ou preço | Comparar taxa página → checkout; testar título da página |
| Muitos checkouts, poucas compras | Checkout/PIX | Revisar checkout, PIX e bump na Kiwify |
| Gastou 2× o CPA alvo (≈ R$ 56) sem venda | Criativo perdedor | Desligar |
| CPA ≤ R$ 28 por 3 dias | Vencedor | +20% de orçamento a cada 48 h; 3 variações do gancho |
| Frequência > 2,5 ou CPA subindo 7–14 dias depois | Criativo cansou | Subir 2–3 novos da fila |

- [ ] **Semana 1:** só observar e cortar perdedores no dia 3 e 6; 1 Reels orgânico por dia no perfil (mesmos ganchos).
- [ ] **Semana 2:** ligar remarketing; 3 variações dos 2 melhores ganchos.
- [ ] **Semana 3:** escalar o que tem lucro; pedir depoimento com print aos compradores (só usar com autorização por escrito).
- [ ] **Semana 4:** criativos com depoimentos reais; avaliar subir o preço do upsell ou testar novo ângulo; atualizar o e-book se o Muse mudou.
- [ ] **Registro:** planilha `criativos/resultados.xlsx` com, por dia e por criativo: gasto, impressões, CTR, cliques, checkouts, compras, CPA, receita (Kiwify por UTM).
