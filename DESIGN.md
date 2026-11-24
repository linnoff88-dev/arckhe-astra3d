---
name: Astra3D
description: Bancada de criaÃ§Ã£o com branco mineral, tinta verde, acento lima e arte tridimensional.
colors:
  paper: "#f7f8f4"
  white: "#fff"
  ink: "#242d27"
  muted: "#60695f"
  line: "#dfe4da"
  soft: "#eef1e9"
  accent: "#d0ec86"
  green: "#384b36"
  focus: "#537a35"
  primary-hover: "#405137"
  export-ink: "#2a3921"
  field-line: "#d8dfd2"
  field-invalid: "#ac432a"
  error: "#a13e22"
  selected-line: "#547337"
  selected-bg: "#f3f7ec"
  preview-bg: "#e9ece5"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(36px, 4.25vw, 61px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  display-editorial:
    fontFamily: "DM Serif Display, serif"
    fontWeight: 400
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "23px"
    fontWeight: 600
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "15px"
    lineHeight: 1.8
  control:
    fontFamily: "Manrope, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.5
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "11px"
    fontWeight: 700
rounded:
  control: "6px"
  icon: "5px"
  preview: "9px"
  surface: "12px"
  mobile-preview: "20px"
spacing:
  field-gap: "8px"
  control-gap: "9px"
  panel: "24px"
  gallery-gap: "27px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "11px 17px"
    typography: "{typography.control}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-export:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.export-ink}"
    rounded: "{rounded.control}"
    padding: "11px 17px"
    typography: "{typography.control}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 17px"
    typography: "{typography.control}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 12px"
  filter-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "9px 16px"
  template-visual:
    rounded: "{rounded.surface}"
---

# Design System: Astra3D

## Overview

**Creative North Star: â€œBancada de criaÃ§Ã£oâ€.** DireÃ§Ã£o registrada no contrato de `index.html`: branco mineral, tinta verde, acento lima, controles precisos e arte tridimensional em grande escala. A interface usa superfÃ­cies claras e tipografia contida para dar espaÃ§o ao trabalho da pessoa.

Este documento descreve a implementaÃ§Ã£o V1 e sua extensÃ£o V2.0 em `src/style.css`, `src/site.css`, `src/config.js`, `src/App.jsx`, `src/Editor.jsx` e `src/Projects.jsx`. Os tokens acima pertencem Ã  galeria e ao editor; as paletas dos sites e a identidade ARCKHÉ do guia tÃªm escopos prÃ³prios.

CaracterÃ­sticas: composiÃ§Ã£o espaÃ§osa na galeria; controles compactos no editor; hierarquia por contraste, divisÃ³rias e escala; conteÃºdo HTML legÃ­vel com ou sem WebGL. Idioma da interface: portuguÃªs brasileiro.

## Colors

A paleta da aplicaÃ§Ã£o combina neutros minerais levemente verdes com tinta escura e lima.

- **Primary:** `accent` destaca exportaÃ§Ã£o, disponibilidade e alguns estados de interaÃ§Ã£o. `green` identifica abas ativas; `focus` destaca navegaÃ§Ã£o por teclado.
- **Neutral:** `paper` Ã© o fundo geral; `white`, os controles e o painel; `ink`, o texto principal; `muted`, descriÃ§Ãµes e metadados; `line`, separadores; `soft`, superfÃ­cies secundÃ¡rias. `preview-bg` distingue a bancada da pÃ¡gina exibida.
- **Estados:** seleÃ§Ã£o usa `selected-line` e `selected-bg`; links invÃ¡lidos usam `field-invalid` e uma explicaÃ§Ã£o em `error`. NÃ£o depender apenas da cor para informar seleÃ§Ã£o ou erro.

**Regra de escopo.** Alterar a paleta de um site nÃ£o altera a identidade do editor. Os cinco conjuntos completos de fundo/tinta/acento/arte/superfÃ­cie estÃ£o em `themes`, em `src/config.js`: Jardim, AteliÃª, Argila, Oceano e Grafite. Preserve esses pares ao criar variantes; cores da arte 3D nÃ£o sÃ£o automaticamente cores adequadas para texto.

O guia em `guia/index.html` segue o template ARCKHÉ separado: fundo escuro (#0c0c10), cards (#16161e), texto (#e9e9ee), Ã¢mbar (#E2A23B) e marca ARCKHÉ em sky (#38bdf8). Seu tema claro possui tokens prÃ³prios em `body.light`. Esse conjunto nÃ£o substitui os tokens minerais da aplicaÃ§Ã£o.

## Typography

Manrope sustenta a aplicaÃ§Ã£o, com pesos locais 400â€“800; DM Serif Display local, peso 400, cria a inflexÃ£o editorial nos tÃ­tulos e modelos. Fallbacks: `sans-serif` e `serif`.

A chamada da galeria e das versÃµes usa `display`, com uma linha editorial; tÃ­tulos de modelos usam `title`. IntroduÃ§Ãµes usam `body`; campos e aÃ§Ãµes, texto de 12px; rÃ³tulos, 11px. Metadados secundÃ¡rios chegam a 9â€“11px na interface desktop. NÃ£o reduzir ainda mais essa escala.

Nos sites exportados, o corpo Ã© Manrope (16px/1.7); a chamada varia entre 44px e 92px, com entrelinha 1.04. A escolha editorial usa DM Serif Display e a escolha sem serifa usa Manrope. Textos longos ocupam aproximadamente 65â€“70ch. Caderno apresenta tÃ­tulos de artigos editoriais e linhas de leitura, sem miniaturas geomÃ©tricas na lista.

O guia usa Sora para tÃ­tulos e aÃ§Ãµes, Inter para corpo (16px/1.65), JetBrains Mono para cÃ³digo, com fontes externas declaradas no prÃ³prio HTML.

## Layout

A galeria tem largura mÃ¡xima de 1440px, margens automÃ¡ticas e padding lateral de 5%. CabeÃ§alho de 91px; introduÃ§Ã£o com 76px acima e 60px abaixo. TrÃªs colunas iguais, intervalo de 27px e visuais com proporÃ§Ã£o 0.91. O roteiro de versÃµes usa um contÃªiner de atÃ© 1250px e linhas com colunas de versÃ£o, descriÃ§Ã£o e entregas.

O editor ocupa 100dvh. CabeÃ§alho de 72px, controles Ã  esquerda em painel rolÃ¡vel de 338px e prÃ©via flexÃ­vel Ã  direita. O painel usa padding de 24px; a prÃ©via tem margens de 25px e rolagem dentro do iframe. O seletor de celular limita a pÃ¡gina a 390px, respeitando o espaÃ§o disponÃ­vel.

- AtÃ© 1050px: galeria com intervalo de 18px, painel de 305px e informaÃ§Ãµes secundÃ¡rias do cabeÃ§alho ocultas.
- AtÃ© 760px: galeria em coluna Ãºnica e margens de 6%; chamada de 38px; cabeÃ§alho quebra a navegaÃ§Ã£o para uma segunda linha. Editor com cabeÃ§alho de 62px e alternÃ¢ncia â€œPersonalizarâ€ / â€œVer prÃ©viaâ€; apenas um painel aparece por vez. Campos passam a 16px. As versÃµes passam a duas colunas.
- A partir de 1600px: painel de 370px, margens da prÃ©via de 38px.
- Sites exportados: hero de duas colunas; a partir de 1200px, hero mÃ­nimo de 790px e arte de 640px. AtÃ© 650px, hero, projetos, sobre e contato passam a fluxo vertical; arte de 370px, seÃ§Ãµes com padding de 55px e 6%.

O guia tem contÃªiner de 1160px com padding de 22px. Seus prÃ³prios breakpoints reorganizam grades (820px/540px), hero (780px), exemplos (680px) e navegaÃ§Ã£o (760px/560px). ConteÃºdo flexÃ­vel usa `min-width:0`, URLs podem quebrar e blocos de cÃ³digo rolam dentro da prÃ³pria largura.

## Elevation & Depth

A aplicaÃ§Ã£o usa principalmente fundos tonais e bordas finas, sem sombra nos cards da galeria. A profundidade vem das geometrias e da composiÃ§Ã£o 3D. O aviso flutuante usa sombra discreta (`0 8px 30px #19251c25`); o diÃ¡logo usa backdrop escuro (#17231dc0).

O guia mantÃ©m sua prÃ³pria linguagem de brilho Ã¢mbar e sombra de figura (`0 30px 80px -30px #000`). NÃ£o transportar esses efeitos para o editor por associaÃ§Ã£o de marca.

## Shapes

SuperfÃ­cies maiores usam curvas de 12px; campos e botÃµes, 6px; Ã­cones, 5px; prÃ©via, 9px ou 20px no modo celular. AÃ§Ãµes circulares e marcadores numerados contrastam com os retÃ¢ngulos discretos. Linhas de 1px separam conteÃºdo; a aba ativa usa linha de 2px.

As geometrias originais identificam Ã“rbita, Forma e Caderno. O fallback sem WebGL mantÃ©m uma forma grÃ¡fica e preserva o texto HTML.

## Components

- **BotÃµes:** primÃ¡rio em tinta sobre branco; exportaÃ§Ã£o em lima com texto escuro; secundÃ¡rio transparente com borda. PrimÃ¡rio muda de fundo no hover; secundÃ¡rio recebe `soft`. Desabilitados tÃªm opacidade 0.4 e cursor indisponÃ­vel. Ãcones recebem nome acessÃ­vel.
- **Filtros e escolhas:** filtros usam `aria-pressed`; estado selecionado em tinta. Paletas e tipografia usam borda verde e fundo suave, com estado semÃ¢ntico de seleÃ§Ã£o. Tags da galeria sÃ£o metadados textuais separados por pontos.
- **Cards:** arte arredondada, tÃ­tulo e descriÃ§Ã£o abaixo, aÃ§Ã£o circular lateral. O visual inteiro abre o modelo e tem nome acessÃ­vel. A hierarquia nÃ£o depende da cena renderizar.
- **Campos:** fundo branco, borda `field-line`, padding de 11px/12px; textarea redimensionÃ¡vel. Erros exibem `aria-invalid` e texto explicativo. Upload mostra estado ocupado e imagem escolhida com aÃ§Ã£o para remoÃ§Ã£o.
- **NavegaÃ§Ã£o e abas:** pÃ¡gina atual com `aria-current` e sublinhado. Abas ConteÃºdo/AparÃªncia/SeÃ§Ãµes possuem `tablist`, `tab`, `tabpanel`, IDs relacionados e tabulaÃ§Ã£o itinerante; setas, Home e End movem foco e seleÃ§Ã£o.
- **PrÃ©via:** iframe nomeado, controles de dispositivo com `aria-pressed`, rÃ³tulo de largura e instruÃ§Ã£o de rolagem. AtualizaÃ§Ã£o apÃ³s 250ms permite digitaÃ§Ã£o contÃ­nua.
- **Feedback e confirmaÃ§Ã£o:** salvamento e avisos usam `role=status`; falha de armazenamento usa `role=alert`. Avisos fecham apÃ³s 7s ou pela aÃ§Ã£o explÃ­cita. RestauraÃ§Ã£o abre diÃ¡logo nativo modal e comeÃ§a com foco em â€œContinuar editandoâ€.

Na aplicaÃ§Ã£o, foco visÃ­vel usa outline de 3px em `focus`, afastado 4px, incluindo campos, links e summaries. O atalho para conteÃºdo revela-se ao receber foco e move foco ao conteÃºdo principal. Sites exportados tÃªm atalho equivalente e outline com acento do tema, afastado 5px.

Movimento reduzido desliga animaÃ§Ãµes e transiÃ§Ãµes da aplicaÃ§Ã£o e a rolagem suave dos sites/guia; a preferÃªncia tambÃ©m Ã© respeitada pelas cenas. Oferecer Sem movimento, Suave e Expressivo, mantendo conteÃºdo legÃ­vel em todos os modos.

## Do's and Don'ts

- **Do** preservar foco visÃ­vel, nomes acessÃ­veis, seleÃ§Ã£o semÃ¢ntica e texto explicativo dos estados.
- **Do** testar galeria, editor e pÃ¡gina exportada em largura mÃ³vel; os breakpoints sÃ£o distintos.
- **Do** reutilizar as paletas completas e manter texto editorial em HTML.
- **Do** distinguir disponibilidade V1/V2.0 dos planos V2.1â€“V6 visualmente e no texto.
- **Don't** aplicar as fontes, glow e cores ARCKHÉ do guia Ã  aplicaÃ§Ã£o automaticamente.
- **Don't** substituir conteÃºdo ou controles por canvas, nem tornar animaÃ§Ã£o necessÃ¡ria para ler e navegar.
- **Don't** apresentar recursos planejados com aparÃªncia de aÃ§Ãµes jÃ¡ disponÃ­veis.


## ExtensÃ£o V2.0: biblioteca e demonstraÃ§Ãµes

Meus projetos reutiliza o cabeÃ§alho, botÃµes e tokens da aplicaÃ§Ã£o. O conteÃºdo Ã© organizado em linhas com swatch do modelo, nome interno, marca, data, quantidade de versÃµes e aÃ§Ãµes. Busca, filtro por modelo e ordenaÃ§Ã£o ficam na mesma barra; no celular passam a linhas sem overflow. RenomeaÃ§Ã£o ocorre na prÃ³pria linha. Arquivo Ã© reversÃ­vel; nÃ£o hÃ¡ diÃ¡logo de exclusÃ£o.

Cada card da galeria oferece aÃ§Ãµes textuais distintas: Ver demonstraÃ§Ã£o (nova aba) e Criar meu site. DemonstraÃ§Ãµes mantÃªm o CSS do site exportado e acrescentam uma faixa simples com retorno aos modelos, indicaÃ§Ã£o de ficÃ§Ã£o e Usar este exemplo. NÃ£o usam o chrome do editor.

O editor acrescenta VersÃµes salvas no rodapÃ© da barra lateral, com limite e aÃ§Ã£o de restauraÃ§Ã£o em diÃ¡logo nativo. Estado Salvando dura atÃ© o commit no IndexedDB. Conflito ou falha fica em aviso persistente com opÃ§Ã£o para salvar uma cÃ³pia. NÃ£o apresentar erro transitÃ³rio como gravaÃ§Ã£o bem-sucedida.

Detalhes observados da extensÃ£o:

- **Linhas da biblioteca:** contÃªiner de atÃ© 1440px, padding de 55px/5%/65px. Linhas planas com divisÃ³rias de 1px, padding vertical de 24px e gap de 22px. Swatch de 80px por no mÃ­nimo 85px, raio de 9px, usando `soft` e `ink` do tema do projeto; tÃ­tulo de 19px, descriÃ§Ã£o de 12px e metadados de 10px. Editar Ã© uma aÃ§Ã£o textual com borda; renomear, duplicar, exportar e arquivar usam Ã­cones nomeados. Projetos arquivados oferecem restauraÃ§Ã£o e nÃ£o exibem Editar.
- **Filtros e busca:** Ativos/Arquivados reutilizam filtros com `aria-pressed`; busca por nome interno ou marca ignora acentos e caixa. Busca e selects tÃªm fundo branco, borda `line` e raio de 6px. Modelo e ordenaÃ§Ã£o usam selects nativos nomeados. Contagem de resultados usa `role=status`; vazio inicial, arquivo vazio e busca sem resultados tÃªm textos distintos. AtÃ© 760px, filtros e busca ocupam linhas prÃ³prias; busca e renomeaÃ§Ã£o usam 16px. Swatch passa a 58px por no mÃ­nimo 72px e aÃ§Ãµes passam para uma linha de largura total.
- **Avisos da biblioteca:** sucesso/informaÃ§Ã£o usa `soft`, `role=status` e fechamento explÃ­cito; erro usa fundo #f8e9dc, texto #7a301b, `role=alert` e Tentar novamente. Ambos usam raio de 7px, padding de 17px/20px e texto de 13px/1.8 (12px no celular). Estes avisos persistem; a duraÃ§Ã£o de 7s acima se refere ao toast do editor.
- **Pontos de retorno:** VersÃµes salvas usa `details`/`summary` nativo, tÃ­tulo de 12px em negrito e contador Ã  direita. Campo opcional de nome e botÃ£o de largura total antecedem a lista, com divisÃ³rias e padding vertical de 12px. Nome de 11px e data de 10px quebram sem alargar o painel. O limite Ã© cinco; nova versÃ£o substitui a mais antiga. Salvar/restaurar ficam desabilitados enquanto hÃ¡ gravaÃ§Ã£o pendente ou operaÃ§Ã£o de versÃ£o em andamento.
- **Faixa da demonstraÃ§Ã£o:** faixa flexÃ­vel em `ink` do site com texto em `bg`, padding de 12px/5%, gap de 20px e Manrope 12px/1.6; links tÃªm peso 700, indicaÃ§Ã£o central tem 11px. AtÃ© 650px, padding lateral de 6%, gap de 12px e texto de 11px; a indicaÃ§Ã£o central Ã© ocultada. A faixa herda a paleta do site demonstrado.
