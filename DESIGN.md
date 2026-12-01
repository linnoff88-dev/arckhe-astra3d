---
name: Astra3D
description: Bancada de criaêÂ§êÂ£o com branco mineral, tinta verde, acento lima e arte tridimensional.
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

**Creative North Star: ê¢â¬ÅBancada de criaêÂ§êÂ£oê¢â¬Â.** DireêÂ§êÂ£o registrada no contrato de `index.html`: branco mineral, tinta verde, acento lima, controles precisos e arte tridimensional em grande escala. A interface usa superfêÂ­cies claras e tipografia contida para dar espaêÂ§o ao trabalho da pessoa.

Este documento descreve a implementaêÂ§êÂ£o V1 e sua extensêÂ£o V2.0 em `src/style.css`, `src/site.css`, `src/config.js`, `src/App.jsx`, `src/Editor.jsx` e `src/Projects.jsx`. Os tokens acima pertencem êÂ  galeria e ao editor; as paletas dos sites e a identidade ARCKHê do guia têÂªm escopos prêÂ³prios.

CaracterêÂ­sticas: composiêÂ§êÂ£o espaêÂ§osa na galeria; controles compactos no editor; hierarquia por contraste, divisêÂ³rias e escala; conteêÂºdo HTML legêÂ­vel com ou sem WebGL. Idioma da interface: portuguêÂªs brasileiro.

## Colors

A paleta da aplicaêÂ§êÂ£o combina neutros minerais levemente verdes com tinta escura e lima.

- **Primary:** `accent` destaca exportaêÂ§êÂ£o, disponibilidade e alguns estados de interaêÂ§êÂ£o. `green` identifica abas ativas; `focus` destaca navegaêÂ§êÂ£o por teclado.
- **Neutral:** `paper` êÂ© o fundo geral; `white`, os controles e o painel; `ink`, o texto principal; `muted`, descriêÂ§êÂµes e metadados; `line`, separadores; `soft`, superfêÂ­cies secundêÂ¡rias. `preview-bg` distingue a bancada da pêÂ¡gina exibida.
- **Estados:** seleêÂ§êÂ£o usa `selected-line` e `selected-bg`; links invêÂ¡lidos usam `field-invalid` e uma explicaêÂ§êÂ£o em `error`. NêÂ£o depender apenas da cor para informar seleêÂ§êÂ£o ou erro.

**Regra de escopo.** Alterar a paleta de um site nêÂ£o altera a identidade do editor. Os cinco conjuntos completos de fundo/tinta/acento/arte/superfêÂ­cie estêÂ£o em `themes`, em `src/config.js`: Jardim, AteliêÂª, Argila, Oceano e Grafite. Preserve esses pares ao criar variantes; cores da arte 3D nêÂ£o sêÂ£o automaticamente cores adequadas para texto.

O guia em `guia/index.html` segue o template ARCKHê separado: fundo escuro (#0a0a14), cards (#1a1a2e), texto (#e8e6e0), êÂ¢mbar (#6C67BD) e ARCKHÉê em sky (#697B93). Seu tema claro possui tokens prêÂ³prios em `body.light`. Esse conjunto nêÂ£o substitui os tokens minerais da aplicaêÂ§êÂ£o.

## Typography

Manrope sustenta a aplicaêÂ§êÂ£o, com pesos locais 400ê¢â¬â800; DM Serif Display local, peso 400, cria a inflexêÂ£o editorial nos têÂ­tulos e modelos. Fallbacks: `sans-serif` e `serif`.

A chamada da galeria e das versêÂµes usa `display`, com uma linha editorial; têÂ­tulos de modelos usam `title`. IntroduêÂ§êÂµes usam `body`; campos e aêÂ§êÂµes, texto de 12px; rêÂ³tulos, 11px. Metadados secundêÂ¡rios chegam a 9ê¢â¬â11px na interface desktop. NêÂ£o reduzir ainda mais essa escala.

Nos sites exportados, o corpo êÂ© Manrope (16px/1.7); a chamada varia entre 44px e 92px, com entrelinha 1.04. A escolha editorial usa DM Serif Display e a escolha sem serifa usa Manrope. Textos longos ocupam aproximadamente 65ê¢â¬â70ch. Caderno apresenta têÂ­tulos de artigos editoriais e linhas de leitura, sem miniaturas geomêÂ©tricas na lista.

O guia usa Sora para têÂ­tulos e aêÂ§êÂµes, Inter para corpo (16px/1.65), JetBrains Mono para cêÂ³digo, com fontes externas declaradas no prêÂ³prio HTML.

## Layout

A galeria tem largura mêÂ¡xima de 1440px, margens automêÂ¡ticas e padding lateral de 5%. CabeêÂ§alho de 91px; introduêÂ§êÂ£o com 76px acima e 60px abaixo. TrêÂªs colunas iguais, intervalo de 27px e visuais com proporêÂ§êÂ£o 0.91. O roteiro de versêÂµes usa um contêÂªiner de atêÂ© 1250px e linhas com colunas de versêÂ£o, descriêÂ§êÂ£o e entregas.

O editor ocupa 100dvh. CabeêÂ§alho de 72px, controles êÂ  esquerda em painel rolêÂ¡vel de 338px e prêÂ©via flexêÂ­vel êÂ  direita. O painel usa padding de 24px; a prêÂ©via tem margens de 25px e rolagem dentro do iframe. O seletor de celular limita a pêÂ¡gina a 390px, respeitando o espaêÂ§o disponêÂ­vel.

- AtêÂ© 1050px: galeria com intervalo de 18px, painel de 305px e informaêÂ§êÂµes secundêÂ¡rias do cabeêÂ§alho ocultas.
- AtêÂ© 760px: galeria em coluna êÂºnica e margens de 6%; chamada de 38px; cabeêÂ§alho quebra a navegaêÂ§êÂ£o para uma segunda linha. Editor com cabeêÂ§alho de 62px e alternêÂ¢ncia ê¢â¬ÅPersonalizarê¢â¬Â / ê¢â¬ÅVer prêÂ©viaê¢â¬Â; apenas um painel aparece por vez. Campos passam a 16px. As versêÂµes passam a duas colunas.
- A partir de 1600px: painel de 370px, margens da prêÂ©via de 38px.
- Sites exportados: hero de duas colunas; a partir de 1200px, hero mêÂ­nimo de 790px e arte de 640px. AtêÂ© 650px, hero, projetos, sobre e contato passam a fluxo vertical; arte de 370px, seêÂ§êÂµes com padding de 55px e 6%.

O guia tem contêÂªiner de 1160px com padding de 22px. Seus prêÂ³prios breakpoints reorganizam grades (820px/540px), hero (780px), exemplos (680px) e navegaêÂ§êÂ£o (760px/560px). ConteêÂºdo flexêÂ­vel usa `min-width:0`, URLs podem quebrar e blocos de cêÂ³digo rolam dentro da prêÂ³pria largura.

## Elevation & Depth

A aplicaêÂ§êÂ£o usa principalmente fundos tonais e bordas finas, sem sombra nos cards da galeria. A profundidade vem das geometrias e da composiêÂ§êÂ£o 3D. O aviso flutuante usa sombra discreta (`0 8px 30px #19251c25`); o diêÂ¡logo usa backdrop escuro (#17231dc0).

O guia mantêÂ©m sua prêÂ³pria linguagem de brilho êÂ¢mbar e sombra de figura (`0 30px 80px -30px #000`). NêÂ£o transportar esses efeitos para o editor por associaêÂ§êÂ£o de marca.

## Shapes

SuperfêÂ­cies maiores usam curvas de 12px; campos e botêÂµes, 6px; êÂ­cones, 5px; prêÂ©via, 9px ou 20px no modo celular. AêÂ§êÂµes circulares e marcadores numerados contrastam com os retêÂ¢ngulos discretos. Linhas de 1px separam conteêÂºdo; a aba ativa usa linha de 2px.

As geometrias originais identificam êârbita, Forma e Caderno. O fallback sem WebGL mantêÂ©m uma forma grêÂ¡fica e preserva o texto HTML.

## Components

- **BotêÂµes:** primêÂ¡rio em tinta sobre branco; exportaêÂ§êÂ£o em lima com texto escuro; secundêÂ¡rio transparente com borda. PrimêÂ¡rio muda de fundo no hover; secundêÂ¡rio recebe `soft`. Desabilitados têÂªm opacidade 0.4 e cursor indisponêÂ­vel. êÂcones recebem nome acessêÂ­vel.
- **Filtros e escolhas:** filtros usam `aria-pressed`; estado selecionado em tinta. Paletas e tipografia usam borda verde e fundo suave, com estado semêÂ¢ntico de seleêÂ§êÂ£o. Tags da galeria sêÂ£o metadados textuais separados por pontos.
- **Cards:** arte arredondada, têÂ­tulo e descriêÂ§êÂ£o abaixo, aêÂ§êÂ£o circular lateral. O visual inteiro abre o modelo e tem nome acessêÂ­vel. A hierarquia nêÂ£o depende da cena renderizar.
- **Campos:** fundo branco, borda `field-line`, padding de 11px/12px; textarea redimensionêÂ¡vel. Erros exibem `aria-invalid` e texto explicativo. Upload mostra estado ocupado e imagem escolhida com aêÂ§êÂ£o para remoêÂ§êÂ£o.
- **NavegaêÂ§êÂ£o e abas:** pêÂ¡gina atual com `aria-current` e sublinhado. Abas ConteêÂºdo/AparêÂªncia/SeêÂ§êÂµes possuem `tablist`, `tab`, `tabpanel`, IDs relacionados e tabulaêÂ§êÂ£o itinerante; setas, Home e End movem foco e seleêÂ§êÂ£o.
- **PrêÂ©via:** iframe nomeado, controles de dispositivo com `aria-pressed`, rêÂ³tulo de largura e instruêÂ§êÂ£o de rolagem. AtualizaêÂ§êÂ£o apêÂ³s 250ms permite digitaêÂ§êÂ£o contêÂ­nua.
- **Feedback e confirmaêÂ§êÂ£o:** salvamento e avisos usam `role=status`; falha de armazenamento usa `role=alert`. Avisos fecham apêÂ³s 7s ou pela aêÂ§êÂ£o explêÂ­cita. RestauraêÂ§êÂ£o abre diêÂ¡logo nativo modal e comeêÂ§a com foco em ê¢â¬ÅContinuar editandoê¢â¬Â.

Na aplicaêÂ§êÂ£o, foco visêÂ­vel usa outline de 3px em `focus`, afastado 4px, incluindo campos, links e summaries. O atalho para conteêÂºdo revela-se ao receber foco e move foco ao conteêÂºdo principal. Sites exportados têÂªm atalho equivalente e outline com acento do tema, afastado 5px.

Movimento reduzido desliga animaêÂ§êÂµes e transiêÂ§êÂµes da aplicaêÂ§êÂ£o e a rolagem suave dos sites/guia; a preferêÂªncia tambêÂ©m êÂ© respeitada pelas cenas. Oferecer Sem movimento, Suave e Expressivo, mantendo conteêÂºdo legêÂ­vel em todos os modos.

## Do's and Don'ts

- **Do** preservar foco visêÂ­vel, nomes acessêÂ­veis, seleêÂ§êÂ£o semêÂ¢ntica e texto explicativo dos estados.
- **Do** testar galeria, editor e pêÂ¡gina exportada em largura mêÂ³vel; os breakpoints sêÂ£o distintos.
- **Do** reutilizar as paletas completas e manter texto editorial em HTML.
- **Do** distinguir disponibilidade V1/V2.0 dos planos V2.1ê¢â¬âV6 visualmente e no texto.
- **Don't** aplicar as fontes, glow e cores ARCKHê do guia êÂ  aplicaêÂ§êÂ£o automaticamente.
- **Don't** substituir conteêÂºdo ou controles por canvas, nem tornar animaêÂ§êÂ£o necessêÂ¡ria para ler e navegar.
- **Don't** apresentar recursos planejados com aparêÂªncia de aêÂ§êÂµes jêÂ¡ disponêÂ­veis.


## ExtensêÂ£o V2.0: biblioteca e demonstraêÂ§êÂµes

Meus projetos reutiliza o cabeêÂ§alho, botêÂµes e tokens da aplicaêÂ§êÂ£o. O conteêÂºdo êÂ© organizado em linhas com swatch do modelo, nome interno, marca, data, quantidade de versêÂµes e aêÂ§êÂµes. Busca, filtro por modelo e ordenaêÂ§êÂ£o ficam na mesma barra; no celular passam a linhas sem overflow. RenomeaêÂ§êÂ£o ocorre na prêÂ³pria linha. Arquivo êÂ© reversêÂ­vel; nêÂ£o hêÂ¡ diêÂ¡logo de exclusêÂ£o.

Cada card da galeria oferece aêÂ§êÂµes textuais distintas: Ver demonstraêÂ§êÂ£o (nova aba) e Criar meu site. DemonstraêÂ§êÂµes mantêÂªm o CSS do site exportado e acrescentam uma faixa simples com retorno aos modelos, indicaêÂ§êÂ£o de ficêÂ§êÂ£o e Usar este exemplo. NêÂ£o usam o chrome do editor.

O editor acrescenta VersêÂµes salvas no rodapêÂ© da barra lateral, com limite e aêÂ§êÂ£o de restauraêÂ§êÂ£o em diêÂ¡logo nativo. Estado Salvando dura atêÂ© o commit no IndexedDB. Conflito ou falha fica em aviso persistente com opêÂ§êÂ£o para salvar uma cêÂ³pia. NêÂ£o apresentar erro transitêÂ³rio como gravaêÂ§êÂ£o bem-sucedida.

Detalhes observados da extensêÂ£o:

- **Linhas da biblioteca:** contêÂªiner de atêÂ© 1440px, padding de 55px/5%/65px. Linhas planas com divisêÂ³rias de 1px, padding vertical de 24px e gap de 22px. Swatch de 80px por no mêÂ­nimo 85px, raio de 9px, usando `soft` e `ink` do tema do projeto; têÂ­tulo de 19px, descriêÂ§êÂ£o de 12px e metadados de 10px. Editar êÂ© uma aêÂ§êÂ£o textual com borda; renomear, duplicar, exportar e arquivar usam êÂ­cones nomeados. Projetos arquivados oferecem restauraêÂ§êÂ£o e nêÂ£o exibem Editar.
- **Filtros e busca:** Ativos/Arquivados reutilizam filtros com `aria-pressed`; busca por nome interno ou marca ignora acentos e caixa. Busca e selects têÂªm fundo branco, borda `line` e raio de 6px. Modelo e ordenaêÂ§êÂ£o usam selects nativos nomeados. Contagem de resultados usa `role=status`; vazio inicial, arquivo vazio e busca sem resultados têÂªm textos distintos. AtêÂ© 760px, filtros e busca ocupam linhas prêÂ³prias; busca e renomeaêÂ§êÂ£o usam 16px. Swatch passa a 58px por no mêÂ­nimo 72px e aêÂ§êÂµes passam para uma linha de largura total.
- **Avisos da biblioteca:** sucesso/informaêÂ§êÂ£o usa `soft`, `role=status` e fechamento explêÂ­cito; erro usa fundo #f8e9dc, texto #7a301b, `role=alert` e Tentar novamente. Ambos usam raio de 7px, padding de 17px/20px e texto de 13px/1.8 (12px no celular). Estes avisos persistem; a duraêÂ§êÂ£o de 7s acima se refere ao toast do editor.
- **Pontos de retorno:** VersêÂµes salvas usa `details`/`summary` nativo, têÂ­tulo de 12px em negrito e contador êÂ  direita. Campo opcional de nome e botêÂ£o de largura total antecedem a lista, com divisêÂ³rias e padding vertical de 12px. Nome de 11px e data de 10px quebram sem alargar o painel. O limite êÂ© cinco; nova versêÂ£o substitui a mais antiga. Salvar/restaurar ficam desabilitados enquanto hêÂ¡ gravaêÂ§êÂ£o pendente ou operaêÂ§êÂ£o de versêÂ£o em andamento.
- **Faixa da demonstraêÂ§êÂ£o:** faixa flexêÂ­vel em `ink` do site com texto em `bg`, padding de 12px/5%, gap de 20px e Manrope 12px/1.6; links têÂªm peso 700, indicaêÂ§êÂ£o central tem 11px. AtêÂ© 650px, padding lateral de 6%, gap de 12px e texto de 11px; a indicaêÂ§êÂ£o central êÂ© ocultada. A faixa herda a paleta do site demonstrado.
