# Vídeos dos criativos C01–C06 no Higgsfield

Fonte: `docs/superpowers/plans/2026-12-08-trafego-e-criativos.md` (Task 4, tabela de criativos).

## Como cada vídeo é montado

Todo vídeo segue **0–3 s gancho → 3–20 s prova → 20–30 s oferta**.

- **Gancho e oferta:** o Higgsfield gera essas partes com o nosso avatar (o guia 3D, e a personagem Muse quando indicado).
- **Prova:** continua sendo **gravação real da tela do Muse**. O Higgsfield não pode inventar a tela do app nem resultados. Isso seria prova falsa, e as regras do projeto proíbem.
- **Montagem:** no CapCut: gancho (IA) + prova (gravação) + oferta (IA), com legenda queimada e a etiqueta "Personagem criado com IA" no canto durante as partes geradas.

## Modelo e parâmetros

| Uso | Modelo Higgsfield | Por quê |
|---|---|---|
| Gancho e oferta com o guia falando | **Seedance 2.5** (`seedance_2_5`), `mode: omni_reference` | Mantém a identidade do avatar a partir das imagens de referência, gera áudio com fala em português, aceita 9:16 e duração de 4 a 30 s. Tem rascunho barato em 480p (`draft: true`), que depois é finalizado em 1080p. |
| C05 (formato UGC, "falando para a câmera") | **Marketing Studio** (`marketing_studio_video`), modo UGC | Feito para anúncio de Reels/TikTok, 12–15 s. Antes é preciso cadastrar o guia como avatar próprio (upload pelo conector completo). |
| Alternativa mais barata | **MAGI-2** (`magi_2`), `start_image` | Áudio nativo, 1080p fixo, renderização mais lenta. |

Valores padrão de todos: `aspect_ratio: 9:16`, `resolution: 1080p` (o rascunho sai em 480p), `generate_audio: true`.

Referências do avatar, para enviar como `image_references` ou `start_image`:

- `public/img/guia-hero.webp`: o guia, de frente. É a referência principal.
- `public/img/guia-apontando.webp`: o guia apontando, usado nas ofertas.
- `public/img/muse-ia.webp`: a personagem Muse, usada em C02.
- Para melhor qualidade, use os PNGs originais em `.apolo-worktrees/muse-infoproduto/MUSE-T10/.orquestracao/imagens-originais/` e `MUSE-T11/...`.

## Regras para todo prompt

- Nunca dizer "oficial", "parceiro da Meta", "ganhe R$" nem "renda extra". Nunca mostrar o logo da Meta.
- O avatar não finge ser um cliente real nem dá depoimento. Ele **apresenta** o e-book.
- O texto na tela entra na edição, não dentro do vídeo gerado. A IA escreve português errado em imagem.
- Fala em português do Brasil, tom de conversa, frases curtas.

## Prompts por criativo

Prompt base de estilo, colado no início de todos:

> Vertical 9:16 social ad. The 3D cartoon guide character from the reference images (same face, hair, outfit, colors), soft lavender studio background with gentle gradient light, Pixar-like render, smooth natural lip-sync, speaks Brazilian Portuguese, friendly upbeat tone, medium close-up, subtle camera push-in. No text, no logos, no phone screens with readable UI.

### C01 — Economia (gancho 4 s, oferta 8 s)

- **Gancho:** o guia segura uma air fryer de cartoon e faz cara de surpresa. Fala: *"Pedi pra IA achar a mesma air fryer mais barata. Olha a diferença."*
- **Prova:** gravação do modelo 01 com a tabela de preços.
- **Oferta** (usar `guia-apontando`): o guia aponta para baixo. Fala: *"Os 20 pedidos prontos tão no e-book Muse na Prática. Trinta e sete reais, pagamento único. Link aqui embaixo."*

### C02 — Curiosidade (vídeo inteiro IA + cortes, 20 s)

- **Gancho:** o guia ao lado da personagem Muse (`muse-ia` em `image_references`). Ela acena e brilha. Fala do guia: *"A Meta colocou uma IA que pesquisa preços por você, e quase ninguém sabe usar."*
- **Prova:** três cortes rápidos das gravações reais: compras, viagem, Instagram.
- **Oferta:** a mesma oferta do C01.
- Legenda obrigatória: "Guia e Muse: personagens ilustrativos criados com IA, não são da Meta".

### C03 — Viagem (gancho 4 s)

- **Gancho:** o guia com mochila e óculos de sol, fundo lavanda com ícones de avião suaves. Fala: *"Montei uma viagem de quatro dias com três mil reais em uma mensagem."*
- **Prova:** gravação do modelo 05.
- **Oferta:** a padrão.

### C04 — Instagram (gancho 4 s)

- **Gancho:** o guia olhando um celular de cartoon com a tela em branco, expressão de "descobri!". Fala: *"Descobri quem não me segue de volta sem baixar nenhum app estranho."*
- **Prova:** pedido do capítulo 6, com os dados borrados.
- **Oferta:** a padrão.

### C05 — Quem vende (Marketing Studio UGC, 15 s)

- O avatar próprio do guia fica em um cenário de loja pequena. Fala: *"Uso a IA pra preparar a mensagem e eu mesmo mando. Assim: peço o texto, reviso e envio. E-book Muse na Prática, link aqui embaixo."*
- Depois entra a gravação dos modelos 17 e 18.
- Não prometer vendas nem faturamento.

### C06 — Erro comum (gancho 5 s)

- **Gancho:** o guia balança a cabeça, meio rindo. Fala: *"Você pede 'quero uma air fryer' e a IA te devolve qualquer coisa. Faz assim:"*
- **Prova:** tela dividida entre o pedido vago e o pedido com a fórmula de 4 partes (gravação real).
- **Oferta:** a padrão.

## Fluxo de geração (quando o conector completo estiver ativo)

1. Subir as 3 imagens do avatar e guardar os IDs de mídia.
2. Gerar o gancho do C01 em rascunho (`draft: true`, 480p) e conferir a identidade, a fala e o sincronismo labial.
3. Se aprovado, finalizar com `draft_job_id` em 1080p e repetir para os outros.
4. Gerar a oferta padrão **uma vez** e reutilizar em C01, C03, C04 e C06.
5. Baixar para `docs/criativos/videos/` (gitignored) e montar no CapCut.

Total de clipes de IA: 6 ganchos + 1 oferta padrão + C05 UGC = **8 gerações** (cerca de 70 s de vídeo).
