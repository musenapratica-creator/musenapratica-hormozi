# Tráfego pago — Plano de implementação

> **Para quem executa:** use superpowers:executing-plans, uma tarefa por vez, marcando os checkboxes (`- [ ]`).
>
> **Quem faz cada passo:**
> - Passos em painéis (Kiwify, Netlify, Gerenciador de Negócios, Gerenciador de Anúncios, Google Ads): dono das contas.
> - Arquivos, textos, criativos e leitura de números: o agente (Claude ou o Codex com as skills de marketing).
>
> **Precisa de OK explícito do dono:** gasto, publicação, mudança de orçamento ou pausa de anúncio ativo.

**Objetivo:** vender o e-book "Muse na Prática" (R$ 37) com Meta Ads de forma lucrativa em 30 dias. Rastreamento confiável, teste contínuo de criativos e regras de decisão feitas em números, não em impressão.

**Arquitetura:**
- Público amplo (Brasil, sem pilha de interesses). O criativo faz a segmentação.
- **Semanas 1–2:** uma campanha de vendas em CBO só para teste.
- **Dia 15 em diante:** duas campanhas sobre o mesmo público, `VND-ESCALA` (~80% da verba, só anúncios aprovados) e `VND-TESTE` (~20%, conceitos novos).
- **Remarketing:** entra quando houver público suficiente, com **oferta diferente**.
- **Revisões:** segunda (decide), quarta (lança) e sexta (escala).

**Ferramentas:**
- Meta Business Suite (Gerenciador de Eventos e de Anúncios), Kiwify (vendas por UTM), Netlify.
- Flow/Higgsfield para vídeos, Codex para estáticos, planilha de resultados.
- Skills: `ads`, `ad-creative`, `analytics`, `conversion-tracking`, `offers`.

**Base:**
- `.agents/product-marketing.md`: contexto, metas e o que o agente pode e não pode fazer.
- `docs/superpowers/plans/2026-12-08-trafego-e-criativos.md`: Tarefas 1–5 (pendências, checkout/Pixel, banco de provas, criativos C01–C10, textos). **Este plano substitui as Tarefas 6 e 7 dele** (montagem e rotina).

## Regras globais

- **Produto e funil:** e-book "Muse na Prática", **R$ 37**, pagamento único, garantia de 7 dias.
  - Order bump "Pack com 100 pedidos prontos", R$ 17.
  - Upsell "Muse para quem vende", R$ 67; downsell "Prospecção no Instagram", R$ 37.
- **Números de planejamento** (não são resultados):
  - Ticket médio estimado **R$ 48,80**.
  - **CPA de empate ≈ R$ 44**, contando ~10% de taxa da Kiwify. MISSING: a taxa real da conta; conferir na Kiwify e recalcular o empate antes do dia 1.
  - **CPA alvo R$ 28** (faixa R$ 20–28). Todas as regras abaixo usam **R$ 28** como âncora.
- **Orçamento:** **R$ 50/dia**, cerca de R$ 1.500 em 30 dias. Só sobe pelas regras da Tarefa 5 e com OK do dono.
- **Evento de otimização:** `Purchase` (compra concluída na Kiwify). `InitiateCheckout` é diagnóstico, não meta.
- **Termos proibidos** em anúncio, página e nome de perfil:
  - Vínculo com a Meta: oficial, parceiro/parceira da Meta, Meta Partner, certificado pela Meta, "curso da Meta".
  - Promessa de ganho: ganhe R$, renda extra (garantida), funcionário digital, prospecta sozinho, comandos secretos, lançamento.
  - Formato errado: curso em vídeo, aulas gravadas, módulos em vídeo, assistir.
- **Identidade e transparência:**
  - Nada de logo, cores ou interface falsa da Meta.
  - Personagem gerado por IA sempre com a etiqueta "Personagem criado com IA".
  - Valores de exemplo sempre com "valores ilustrativos".
  - Nada de depoimento inventado. Só depoimento real, com autorização por escrito.
- **Nome das contas:** página, perfil e conta de anúncios com nome próprio, sem "Muse" nem "Meta" (ex.: "Na Prática com IA").
- **UTM:** `utm_source=meta&utm_medium=paid&utm_campaign=<campanha>&utm_content=<ID do criativo>&utm_term=<conjunto>`.
- **Nomes no Gerenciador:**
  - Campanha `VND-TESTE`, `VND-ESCALA`, `VND-REMARKETING`.
  - Conjunto `AMPLO-BR`.
  - Anúncio `<ID>-<formato>-<variação>`, ex.: `C06-VID-A`, `C07-IMG-B`.
- **Nunca** editar um anúncio que está rodando (reinicia o aprendizado). Para mudar, duplicar e lançar ao lado.
- **Nunca** pausar sem um substituto pronto.
- **Atribuição:** a Meta (7 dias clique / 1 dia visualização) e a Kiwify (UTM) contam diferente. Comparar lado a lado, nunca somar.

## Pontos de atenção na revisão

1. **Página no navegador do Instagram:**
   - A página precisa abrir e o botão levar ao checkout dentro do navegador do app, não só no Chrome do computador.
   - Se falhar ali, a campanha gasta e não vende.
   - A Tarefa 1 testa isso num celular real.
2. **Compra sem `Purchase`, ou contada em dobro (Pixel + API sem deduplicação):** a Meta otimiza no escuro ou acha que vende o dobro. Nada vai ao ar sem a compra de teste aparecendo **uma vez**.
3. **Anúncio reprovado por citar a marca da Meta:**
   - Ter na fila versões que falam só "Muse" ou "a nova IA do WhatsApp/Instagram", sem "Meta", e sem o personagem.
   - Também ter versões sem nenhum nome de produto, centradas na tarefa (ex.: "pedi para a IA comparar preços").
4. **Poucas compras para a Meta aprender:**
   - Com R$ 50/dia não se chega a 50 compras por semana, então a campanha fica em aprendizado limitado.
   - É esperado. Não mexer por causa do aviso; mexer só pelas regras da Tarefa 5.
5. **Decidir com amostra pequena:**
   - Desligar um anúncio com R$ 15 gastos ou escalar depois de uma venda são os erros mais caros.
   - Os portões de gasto da Tarefa 5 existem para isso. Os últimos 2 dias sempre têm compras atrasadas.

---

### Tarefa 1: Pré-voo de rastreamento e contas

Pré-requisito: Tarefas 1 e 2 do plano `trafego-e-criativos` concluídas (contato real, entregáveis do funil, Netlify, Pixel e API de Conversões na Kiwify).

**Entregável:** `docs/marketing/pre-voo.md` com cada item abaixo marcado OK, data e print ou observação. Sem todos OK, não há Tarefa 4.

- [ ] **Passo 1:** conferir as contas.
  - Página, Instagram e conta de anúncios com nome próprio (Regras globais).
  - Forma de pagamento cadastrada pelo dono.
  - Domínio verificado no Gerenciador de Negócios.
- [ ] **Passo 2:** no Gerenciador de Eventos, `Purchase` como evento prioritário do domínio.
  - A Kiwify enviando `Purchase` pelo Pixel **e** pela API de Conversões.
  - Os dois com o mesmo `event_id` (deduplicação).
- [ ] **Passo 3:** teste no celular, dentro do Instagram.
  - Abrir a pré-visualização de um anúncio em rascunho com UTM `utm_campaign=preflight&utm_content=TESTE`.
  - Aceitar cookies; ver `PageView`, `ViewContent` e `InitiateCheckout` (37, BRL) em "Testar eventos".
  - Conferir que o checkout da Kiwify abre no navegador do app com as UTMs na URL.
- [ ] **Passo 4:** compra de teste com PIX, aceitando o bump.
  - Conferir que o e-book chegou e que a venda aparece na Kiwify com `utm_content=TESTE`.
  - Conferir **um** `Purchase` com valor (não dois) no Gerenciador de Eventos.
  - Reembolsar.
- [ ] **Passo 5:** velocidade.
  - PageSpeed Insights da página no celular com LCP ≤ 2,5 s.
  - Se passar disso, anotar como FIX antes de ligar.
- [ ] **Passo 6:** commit `docs: pre-flight checklist for paid traffic`.

### Tarefa 2: Matriz de criativos e lote 1

Use a skill `ad-creative`. O criativo é a segmentação: cada peça fala com um tipo de pessoa.

**Entregável:**
- `docs/marketing/matriz-criativos.md`, com uma linha por anúncio: ID, conceito, ângulo, nível de consciência, palavra de identidade, formato, prova usada, status.
- O lote 1 pronto: **8 estáticos + 4 vídeos**, nomeados como nas Regras globais.

**Eixos da matriz:**
- **Conceito** (a verdade do produto):
  - "saber pedir muda o resultado";
  - "20 pedidos prontos";
  - "revisar antes de aprovar".
- **Ângulo:** economia (C01), curiosidade (C02), viagem (C03), Instagram (C04), quem vende (C05), erro comum (C06), fórmula (C07), o que vem (C08), personagens (C09), carrossel (C10).
- **Nível de consciência:**
  - "não sabe que o Muse existe";
  - "já usou e achou fraco";
  - "quer usar para vender".
- **Palavra de identidade** no título ou na 1ª linha: "para quem compra online", "para quem vai viajar", "para quem vende no Instagram", "para quem já tentou e não gostou".

**Passos:**

- [ ] **Passo 1:** preencher a matriz com os ângulos C01–C10 e marcar o que já existe.
  - Vídeos C01, C04 e C06 do Flow (com etiqueta de IA).
  - Ganchos C02 e C04 do Higgsfield.
  - Gravações reais da Tarefa 3 do plano anterior.
- [ ] **Passo 2:** produzir os estáticos antes dos vídeos.
  - 8 peças 4:5: C07, C08 e C10 (capa do carrossel), mais 5 versões estáticas dos ganchos C01, C03, C04, C05 e C06.
  - Estilo nativo (print de conversa, anotação à mão, foto de celular), sem cara de anúncio.
  - Texto por cima em HTML ou Canva, nunca dentro da imagem gerada.
- [ ] **Passo 3:** fechar os 4 vídeos do lote 1: C01, C04 e C06 do Flow, mais C03 ou C02.
  - Legendas queimadas e 9:16.
  - Gancho nos 3 primeiros segundos, prova, e a oferta "R$ 37, pagamento único".
- [ ] **Passo 4:** passar cada peça pela lista de controle e registrar OK/FALHA na matriz.
  - Termos proibidos.
  - Etiqueta "Personagem criado com IA" quando houver personagem.
  - "valores ilustrativos" quando houver preço de exemplo.
  - Versão sem "Meta" no texto.
- [ ] **Passo 5:** commit `docs: creative matrix and batch 1`. As mídias ficam fora do git, em `docs/criativos/videos/` e na pasta de estáticos, que é ignorada.

### Tarefa 3: Textos dos anúncios

Use as skills `ad-creative` e `copywriting`. Na Meta atual, texto principal **longo** ajuda o algoritmo a entender para quem mostrar.

**Entregável:** `docs/marketing/textos-anuncios.md` com:
- 3 textos principais longos (120–200 palavras), cada um em duas versões: com "Meta" e sem "Meta".
- 4 variações de identidade do melhor texto.
- 8 títulos (até 40 caracteres) e 2 descrições.

- [ ] **Passo 1:** escrever os 3 textos longos a partir dos 3 curtos da Tarefa 5 do plano anterior (direto, história, quem vende).
  - Estrutura: problema (pedido vago, resposta genérica) → o que muda (fórmula de 4 partes, com exemplo) → o que vem no e-book (9 capítulos, 20 pedidos, PDF no celular) → condição (R$ 37, pagamento único, 7 dias de garantia) → chamada.
  - Sem urgência ou escassez inventada.
- [ ] **Passo 2:** reescrever o texto "direto" para 4 identidades (compra online, viagem, quem vende no Instagram, quem já tentou), mudando só o necessário.
- [ ] **Passo 3:** 8 títulos e 2 descrições. Todos sem termo proibido e sem promessa de resultado individual.
- [ ] **Passo 4:** rodar a checagem de termos proibidos no arquivo:

```bash
grep -inE "oficial|parceir[oa] (da )?meta|meta partner|certificado pela meta|curso da meta|ganhe r\\$|renda extra|funcion[aá]rio digital|prospecta sozinho|comandos secretos|lan[cç]amento|curso em v[ií]deo|aulas gravadas|m[oó]dulos em v[ií]deo|assistir" docs/marketing/textos-anuncios.md
```

Resultado esperado: só as linhas da seção "Nunca usar", se houver; nenhuma linha em texto de anúncio.

- [ ] **Passo 5:** commit `docs: ad copy for paid traffic`.

### Tarefa 4: Montagem da conta (dia 1)

**Entregável:** campanha `VND-TESTE` em rascunho, revisada pelo dono e publicada com OK. Tudo registrado em `docs/marketing/estrutura-conta.md`.

| Campanha | Quando | Objetivo e orçamento | Conjunto | Anúncios |
|---|---|---|---|---|
| `VND-TESTE` | Dia 1 | Vendas → Compra, CBO **R$ 50/dia** (dias 1–14) e depois **R$ 10/dia** (~20%) | `AMPLO-BR`: Brasil, 18–65+, sem interesses, posicionamentos Advantage+ | Lote 1: 8 estáticos + 4 vídeos (teto de 12) |
| `VND-ESCALA` | Dia 15, se houver anúncio aprovado (Tarefa 5) | Vendas → Compra, CBO **R$ 40/dia** (~80%) | `AMPLO-BR` | Só anúncios aprovados, copiados do teste com o mesmo ID de post |
| `VND-REMARKETING` | Quando "visitou a página em 14 dias" passar de 1.000 pessoas | Vendas → Compra, **R$ 5/dia** (10%): sai da `VND-TESTE` até o dia 14 e da `VND-ESCALA` depois (fica R$ 35 + R$ 10 + R$ 5) | Visitou 14 dias + iniciou checkout 7 dias, sem compradores | **Oferta e mensagem diferentes** (Passo 4) |

Teto de anúncios: (orçamento diário × 14) ÷ (2 × R$ 28).
- Dias 1–14 (R$ 50): 12 anúncios. Com mais que isso, nenhum recebe verba suficiente para ser julgado.
- Dia 15 em diante (`VND-TESTE` com R$ 10): **2 a 3 testes por vez**.
- No teto, para lançar um novo, sai um antes.

- [ ] **Passo 1:** criar `VND-TESTE` em rascunho com o conjunto `AMPLO-BR` e excluir compradores (público personalizado `Purchase` 180 dias). Idade 18–65+ é sugestão do público amplo; a única restrição é o país.
- [ ] **Passo 2:** subir os 12 anúncios, cada um com:
  - um texto da Tarefa 3, combinado ao ângulo;
  - título;
  - URL com a UTM do padrão (`utm_content` = nome do anúncio).
- [ ] **Passo 3:** abrir 3 pré-visualizações no celular e conferir a UTM na Kiwify (como na Tarefa 1). Publicar só com OK do dono.
- [ ] **Passo 4:** deixar os anúncios do remarketing prontos em rascunho:
  - **Objeção:** "É PDF, lê no celular, tem 7 dias de garantia". MISSING: objeções reais; trocar pelas perguntas que chegarem nos comentários e no direct.
  - **Outra oferta:** o downsell "Prospecção no Instagram" (R$ 37) para quem chegou pelos ângulos C04 e C05.
  - **Valor primeiro:** carrossel com 3 pedidos prontos de graça e o e-book no último slide.
- [ ] **Passo 5:** commit `docs: ad account structure`.

### Tarefa 5: Regras de decisão

**Entregável:** `docs/marketing/regras-decisao.md` com a tabela abaixo e um exemplo resolvido com números de mentira marcados como exemplo. A skill `ads` aplica essas regras toda segunda-feira.

Adaptado do sistema de decisão de Meta da skill `ads` (pensado para B2B), trocando "custo por lead qualificado" por **CPA de compra**, com âncora **R$ 28**. São pontos de partida: recalibrar com 30 dias de dados reais.

| Etapa | Quando | Regra | Ação |
|---|---|---|---|
| Entrega | Dia 7 de cada anúncio | Gasto < (orçamento diário da campanha ÷ nº de anúncios) × 7 × 0,5, ou seja, < R$ 14,60 com R$ 50 e 12 anúncios | A Meta descartou: desligar. Refazer só gancho ou imagem |
| Portão de dados | Toda segunda | Gasto < 3 × R$ 28 = **R$ 84** | Esperar, sem julgar |
| Conceito morto | Gasto ≥ R$ 84 | 0 compras | Desligar e abandonar o conceito (não iterar) |
| Custo | Gasto ≥ R$ 84 | CPA ≤ R$ 28 | Candidato a vencedor |
| | | R$ 28–42 | Observar mais uma semana |
| | | > R$ 42 (1,5×) | Trocar: mudar oferta ou ângulo |
| Aprovação para `VND-ESCALA` | Segunda | ≥ 5 compras, CPA ≤ R$ 28, ≥ 7 dias rodando e ≥ 1 compra nos últimos 3 dias | Copiar para `VND-ESCALA` |
| Cansaço | Segunda | Frequência > 2,5 (alerta) ou > 4 (crítico); CTR do link 20% abaixo do pico; CPM +30% em 2 semanas | Alerta: preparar 2 variações. Crítico: trocar |
| Escala | Sexta | CPA ≤ R$ 28 por 2 semanas, frequência < 3, ≥ 3 substitutos prontos | +20% no orçamento, no máximo a cada 5 dias (com OK do dono) |
| Recuo | Sexta | CPA > R$ 42 depois de uma subida | −20 a 30% no orçamento, estabilizar 2 semanas, voltar a subir +10% por semana |

**Diagnóstico do funil** (rodar antes de culpar o criativo):

| Sinal | Leitura | Ação |
|---|---|---|
| CTR do link < 0,8% | Gancho fraco | Novo gancho, mesma prova |
| CTR bom, poucos `InitiateCheckout` | Página não cumpre a promessa do anúncio | Conferir se o título da página repete a promessa do anúncio; teste A/B da página (skill `cro`) |
| Muitos checkouts, poucas compras | Checkout, PIX ou preço | Revisar checkout e PIX na Kiwify |
| `Purchase` na Meta ≠ vendas na Kiwify (diferença > 30%) | Rastreamento | **INVESTIGATE**: parar decisões até conferir a deduplicação |

**Regra de otimização:**
- Se depois de 14 dias a conta tiver menos de 1 compra por dia, mas checkouts saudáveis, testar uma campanha paralela otimizando para `InitiateCheckout`.
- A decisão continua sendo pelo CPA de compra na Kiwify.

**Passos:**

- [ ] **Passo 1:** escrever o arquivo com as duas tabelas e o exemplo resolvido.
- [ ] **Passo 2:** commit `docs: paid traffic decision rules`.

### Tarefa 6: Rotina de 30 dias e registro

**Entregáveis:**
- `docs/marketing/resultados.xlsx`, uma linha por dia e por anúncio: gasto, impressões, frequência, CTR do link, cliques, `InitiateCheckout`, compras na Meta, vendas na Kiwify por `utm_content`, receita, CPA.
- `docs/marketing/revisoes.md`, com uma entrada por revisão.

**Semana fixa:**
- **Segunda (decide):**
  - Seguir a ordem gasto → tráfego → conversões → cansaço → página → rastreamento.
  - Aplicar as regras da Tarefa 5.
  - Fechar com **uma** decisão: HOLD, FIX, TEST ou INVESTIGATE.
- **Quarta (lança):** novos anúncios nos espaços livres.
- **Sexta (escala):** subidas ou recuos de orçamento, sempre com OK do dono.

**Passos:**

- [ ] **Passo 1:** criar a planilha com as colunas acima e uma aba de resumo semanal (gasto, vendas Kiwify, CPA, receita, lucro).
- [ ] **Semana 1 (dias 1–7):**
  - Só observar. Nenhuma mudança antes do dia 7, exceto INVESTIGATE de rastreamento.
  - Publicar 1 Reels orgânico por dia com os mesmos ganchos.
  - No dia 7, rodar a etapa "Entrega".
- [ ] **Semana 2 (dias 8–14):**
  - Primeira segunda de decisão.
  - Ligar `VND-REMARKETING` se o público passar de 1.000 pessoas.
  - Produzir o lote 2: 4 estáticos novos e 2 variações de gancho dos melhores.
- [ ] **Semana 3 (dias 15–21):**
  - Criar `VND-ESCALA` se houver anúncio aprovado; senão, a verba continua inteira no teste.
  - Pedir depoimento com print aos compradores (só usar com autorização por escrito).
- [ ] **Semana 4 (dias 22–30):**
  - Escalar pelo protocolo.
  - Lote 3 com depoimentos reais, se houver.
  - Recalcular empate e CPA alvo com os números reais.
- [ ] **Todo domingo:**
  - Registrar em `revisoes.md`: fatos, hipóteses e o que faltou (MISSING).
  - Registrar na seção "Aprendizados" de `.agents/product-marketing.md`: ângulos vencedores e perdedores, objeções ouvidas. Ângulo já testado não volta como ideia nova.
- [ ] **Passo final:** commit semanal `docs: paid traffic week N review`.

### Tarefa 7: Canais além da Meta (a partir do dia 31, com condição)

**Entregável:** `docs/marketing/canais-fase-2.md` com a decisão de cada canal (sim, não ou ainda não) e o porquê, usando só os números dos 30 dias.

| Canal | Só entra se | Teste mínimo |
|---|---|---|
| Google Pesquisa | Houver volume de busca por "como usar o Muse", "Muse IA", "Muse WhatsApp" no Planejador de Palavras-chave. MISSING: o volume hoje | 1 campanha, só termos de intenção, R$ 20/dia por 14 dias, conversão `Purchase` importada |
| TikTok Ads | Algum vídeo tiver CPA ≤ R$ 28 na Meta | O mesmo vídeo vencedor, público amplo, R$ 30/dia por 14 dias |
| YouTube Shorts (Demand Gen) | Houver ≥ 3 vídeos aprovados | Os vídeos aprovados, R$ 20/dia por 14 dias |
| Parcerias com criadores (anúncio de parceria na Meta) | O alcance mensal da conta cair, ou a frequência passar de 3,5 | 1 criador de nicho (compras, viagem ou Instagram para negócios), com o post testado no orgânico antes de pagar |

- [ ] **Passo 1:** preencher a tabela com os dados dos 30 dias e escrever uma linha de decisão por canal.
- [ ] **Passo 2:** commit `docs: phase 2 channel decision`.
