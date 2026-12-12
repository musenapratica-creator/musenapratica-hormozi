# Especificação — Etapa 1: landing page + checkout Kiwify

Base: [Muse-Infoproduto-Plano-Trafego.pdf](../../../Muse-Infoproduto-Plano-Trafego.pdf), seções 2, 3 e 4.

## Etapas do projeto (visão geral)

| Etapa | Entrega | Plano |
|---|---|---|
| **1** | Landing page publicada, venda funcionando na Kiwify (PIX/cartão, order bump, upsell), Pixel da Meta medindo | este documento |
| 2 | Criativos (6 ângulos) e campanha no Meta Ads | plano próprio, depois da etapa 1 |
| 3 | Avatar de IA como “rosto” do produto (vídeo da página e criativos) | plano próprio |

Gravar as aulas e montar o pack de pedidos são tarefas do dono do produto e correm em paralelo; a etapa 1 só precisa do produto criado na Kiwify.

## O que a etapa 1 entrega

1. **Página única estática** (`index.html`) em português, pensada primeiro para celular (360 px de largura), com estas seções em ordem:
   1. Topo: título “Use a nova IA da Meta para economizar nas compras, planejar viagens e crescer no Instagram”, subtítulo, botão de compra.
   2. Vídeo de demonstração (60–90 s). Até o vídeo existir, um bloco reservado com o texto “Vídeo em breve”.
   3. Benefícios: os 8 da seção 2 do PDF (economizar nas compras, viajar gastando menos, rotina no automático, lazer organizado, Instagram mais forte, IA no WhatsApp, carro usado sem dor de cabeça, usar com segurança).
   4. Para quem é: quem quer economizar, quem viaja, quem vende pelo Instagram.
   5. O que tem dentro: módulos 0 a 7 + “Atualizações” (tabela da seção 2 do PDF).
   6. Bônus: “Muse para conseguir clientes no Instagram”.
   7. Oferta: nome “Muse na Prática”, preço **R$ 37**, “Garantia de 7 dias”, botão de compra.
   8. Perguntas frequentes (6): Funciona no Brasil? Preciso pagar o Muse? Funciona no iPhone e Android? Como recebo o acesso? E se o Muse mudar? E se eu não gostar?
   9. Rodapé com o aviso exato: “E-book independente, sem vínculo com a Meta. Muse é marca da Meta Platforms.” e links para Política de Privacidade e Termos de Uso.
2. **Páginas `privacidade.html` e `termos.html`**, exigidas pelo Meta Ads e pela LGPD.
3. **Botões de compra** levando ao link do checkout Kiwify e **repassando** os parâmetros de rastreio da URL da página: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `src`, `sck`.
4. **Pixel da Meta** na página: `PageView` e `ViewContent` ao carregar; `InitiateCheckout` (valor 37, moeda BRL) ao clicar no botão de compra. O evento `Purchase` é enviado pela integração nativa da Kiwify (Pixel + API de Conversões), não pela página.
5. **Aviso de cookies (LGPD):** botões “Aceitar” e “Recusar”. O Pixel só carrega depois de “Aceitar”. A escolha fica guardada no navegador e o aviso não volta.
6. **Configuração por variável de ambiente:** `VITE_KIWIFY_CHECKOUT_URL` (obrigatória, precisa começar com `https://pay.kiwify.com.br/`) e `VITE_META_PIXEL_ID` (opcional; sem ela a página funciona sem Pixel).
7. **Publicação na Netlify**, com domínio próprio quando houver.
8. **Kiwify configurada:** produto R$ 37, order bump “Pack com 100 pedidos prontos” R$ 17, upsell de 1 clique “Muse para quem vende” R$ 67, garantia de 7 dias, área de membros, Pixel + token da API de Conversões, uma compra de teste ponta a ponta.

## Direção visual e animação

A página precisa parecer um produto de IA bem acabado: escura, com brilho e movimento, mas sem ficar lenta no celular. Quase todo o tráfego vem de anúncio no celular, e página lenta faz perder venda e encarece o anúncio.

**Visual**
- Fundo quase preto `#07060F`, texto `#F4F3FF`, destaque em degradê violeta `#5B3DF5` → `#8B5CF6` com toques de ciano `#22D3EE`. Contraste mínimo AA.
- Fonte Sora (variável, hospedada no próprio site, `font-display: swap`).
- “Aurora” no topo: 3 manchas de cor desfocadas que se movem devagar atrás do título, mais uma grade fina e granulado por cima.
- Cartões de vidro (fundo translúcido, borda de 1 px com brilho, `backdrop-filter`).
- No topo, um **celular desenhado em HTML** mostrando uma conversa com o Muse: o pedido aparece sendo digitado, três pontinhos de “pensando” e depois 3 cartões de resultado com preço, terminando com “Economia: R$ X”. A conversa se repete em loop. Os textos e valores vêm de um arquivo de dados e devem ser trocados pelos de um teste real gravado; até lá, a legenda “Exemplo ilustrativo” aparece abaixo do celular.
- Nada de logo, cores ou identidade visual da Meta ou do Muse; o celular mostra uma interface genérica.

**Animações (GSAP + ScrollTrigger + TextPlugin)**
- Topo: o título **não começa escondido**, porque é o maior elemento da tela e escondê-lo atrasa a nota de velocidade (LCP). A expressão “IA da Meta” tem um brilho que percorre o degradê em loop. Etiqueta, subtítulo, botão e celular entram em sequência em até 1,2 s.
- Benefícios: cartões entram em grupo ao rolar (`ScrollTrigger.batch`). No desktop, a borda do cartão brilha seguindo o mouse.
- Módulos: linha do tempo vertical que vai sendo preenchida conforme a rolagem (`scrub: 1`), e cada módulo acende quando a linha chega nele.
- Oferta: preço conta de 0 a 37 uma vez quando aparece. O botão de compra tem um reflexo passando a cada 3 s e um brilho pulsando.
- Botões de compra fixos: no celular, depois que o botão do topo sai da tela, aparece uma barra fixa embaixo com o preço e o botão; ela some quando a seção Oferta está visível.
- **Movimento reduzido:** se o sistema pede `prefers-reduced-motion: reduce`, nenhuma animação roda e tudo aparece parado.
- **Se o JavaScript falhar**, todo o conteúdo continua visível: só se esconde algo para animar depois que o script confirmou que vai animar; se a animação não começar em 2,5 s, tudo aparece.

**Regras de UX (ui-ux-pro-max: padrão “Product Demo + Features” e estilo “Dark Mode”)**
- A conversa animada do celular tem um botão **Pausar/Continuar** (≥ 44×44 px, com `aria-label`), para nos ensinar e para cumprir a regra de conteúdo que se move por mais de 5 s. Ela para quando sai da tela. Com movimento reduzido, mostra parado o estado final (pedido + 3 resultados + economia).
- Ícones dos benefícios em SVG (Lucide, embutidos no HTML), nunca emoji; ícones decorativos com `aria-hidden="true"`.
- Contraste de texto ≥ 4,5:1 sobre o fundo escuro (inclusive o texto cinza e o texto dentro dos cartões de vidro); anel de foco visível em todos os links e botões (`:focus-visible`).
- Áreas de toque ≥ 44×44 px e ≥ 8 px entre elas; texto do corpo com 16 px e entrelinha 1,5.
- Hover e foco com transição de 150–300 ms; `cursor: pointer` em tudo que é clicável.
- Testar nas larguras 375, 768, 1024 e 1440 px.
- Depoimentos só quando houver compradores reais, com autorização; nunca inventados (fica para depois do lançamento).

**Metas de desempenho (celular, Lighthouse)**
- Desempenho ≥ 85, LCP ≤ 2,5 s, CLS ≤ 0,1.
- JavaScript total ≤ 90 KB comprimido.
- Animar só `transform` e `opacity` (e `background-position` no brilho do título).

## Melhorias a partir da página de referência (Muse Lucrativo, analisada em 08/12/2026)

A referência é um concorrente direto (guia em PDF + 5 bônus, R$ 27,90, tema claro com mascote 3D). Pegamos as **ideias de estrutura** que funcionam, com textos, visual e nomes próprios (nada copiado), e superamos onde ela é fraca.

**O que entra na nossa página:**
1. **Cabeçalho fixo** (todas as larguras): marca “Muse na Prática”, âncoras “Como funciona”, “O que você recebe”, “Oferta”, “Dúvidas” (as âncoras somem abaixo de 768 px) e botão de compra. Fundo de vidro escuro ao rolar.
2. **Preço e segundo botão no topo:** “R$ 37 · pagamento único” logo abaixo do subtítulo; ao lado do botão de compra, um botão secundário “Ver na prática” que rola até a demonstração.
3. **Demonstração interativa com abas** no lugar do celular fixo: abas “Compras”, “Viagem”, “Instagram” e “Negócio”. Cada aba troca a conversa do celular (pedido + etapas “Entendendo o pedido → Buscando → Comparando → Pronto” + resultados). Rótulo “Exemplo ilustrativo” e botão “Repetir”. Teclado: as abas seguem o padrão `role="tablist"` com setas.
4. **Bloco “Sem o curso × Com o curso”:** duas colunas comparando pedidos vagos e respostas genéricas com pedidos completos (objetivo + limite + prazo) e resultados comparáveis.
5. **“O que você recebe” visual:** cartões com capa ilustrada para cada entrega (aulas em vídeo, biblioteca de pedidos prontos, bônus Instagram, aulas de atualização), em vez de só uma lista.
6. **Oferta com lista de itens e selos de confiança:** checklist do que vem no pacote + selos “Checkout Kiwify”, “Acesso imediato por e-mail”, “Garantia de 7 dias”, “Pagamento único”.
7. **Chamada final** antes do rodapé: frase curta + preço + botão.
8. **FAQ ampliado** (8 perguntas): somar “Posso começar do zero?” e “O pagamento é mensal?”.

**Onde superamos a referência:**
- Vídeo real com a tela do Muse e avatar guia (Task 9), em vez de só ilustração.
- Promessas honestas: nada de “comandos secretos”, “renda extra” ou “funcionário digital” que trabalha sozinho — isso arrisca reprovação de anúncio e reembolso.
- Página rápida (meta de Lighthouse) e animada com GSAP; tema escuro “cara de IA”.
- Checkout funcionando antes de anunciar (a referência mostra “Checkout pendente”).

## Avatar na página (entra quando o avatar existir — etapa 3)

O avatar é o **guia do curso**, um personagem 3D cartoon (cabeça grande, óculos, moletom com capuz, cores da página), e não um “avatar do Muse” nem da Meta: nunca usar nome, logo ou visual que sugira produto oficial.

Onde ele aparece:
1. **Topo:** o avatar ao lado do celular (no celular, acima dele), com um balão: “Oi! Eu sou [nome], seu guia no Muse. Te mostro na prática.” Leve flutuação e piscar em loop (GSAP, só `transform`/`opacity`, desligado com movimento reduzido).
2. **Vídeo:** o vídeo de 60–90 s apresentado pelo avatar, com a tela real do Muse, substitui o “Vídeo em breve”. Com legendas embutidas e botão de som; não toca sozinho com som.
3. **Oferta:** avatar pequeno ao lado da garantia, com o balão “Se não curtir, a Kiwify devolve seu dinheiro em até 7 dias.”
4. **Aviso de IA:** abaixo da primeira aparição, em texto pequeno e legível: “[Nome] é um apresentador virtual criado com IA.”

Formato dos arquivos: imagens do avatar em WebP/AVIF com fundo transparente, com `width`/`height` definidos (sem CLS) e carregamento preguiçoso fora do topo; o do topo não pode atrasar o LCP (o título continua sendo o maior elemento).

## Regras de texto (valem para toda a página)

- Proibido nos textos: “oficial”, “parceiro Meta”, “parceira da Meta”, “Meta Partner”, “certificado pela Meta”, promessas de renda (“ganhe R$”, “renda extra garantida”), “prospecta sozinho”, “no automático” aplicado a clientes.
- Sem logo, cores ou identidade visual da Meta ou do Muse.
- Não citar como disponível no Brasil o Muse dentro do Direct nem a organização de posts salvos.

## Fora da etapa 1

Checkout próprio, área de membros própria, A/B test na página, criativos, avatar de IA, página de obrigado personalizada (usa-se a da Kiwify).
