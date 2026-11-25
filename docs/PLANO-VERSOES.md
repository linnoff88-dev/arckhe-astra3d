# Astra3D ê¢â¬â plano de todas as versêÂµes

DecisêÂ£o de produto, 13/09/2026. A sequêÂªncia abaixo êÂ© um plano de evoluêÂ§êÂ£o, nêÂ£o uma previsêÂ£o de prazo. V1 e V2.0 estêÂ£o implementadas; V2.1ê¢â¬âV2.2 e V3ê¢â¬âV6 dependem dos critêÂ©rios e integraêÂ§êÂµes indicados. O produto êÂ© uma biblioteca prêÂ³pria, inspirada nas famêÂ­lias de experiêÂªncias do material fornecido, sem redistribuir o prompt pack.

## VisêÂ£o e fluxo

Escolher um modelo ê¢â â personalizar ê¢â â visualizar ê¢â â exportar/publicar. A interface visual opera primeiro; o chat serêÂ¡ um segundo modo de editar a MESMA configuraêÂ§êÂ£o validada. A pessoa mantêÂ©m o controle, vêÂª mudanêÂ§as antes de aplicêÂ¡-las e pode desfazer.

## V1 ê¢â¬â EstêÂºdio local (implementaêÂ§êÂ£o inicial)

**Pessoa atendida:** profissional, agêÂªncia ou autor que precisa colocar seu conteêÂºdo num site apresentêÂ¡vel.

**Entregas:** galeria com trêÂªs modelos, editor êÂ  esquerda e prêÂ©via êÂ  direita, desktop/celular, cores e fontes em combinaêÂ§êÂµes testadas, intensidade de movimento, imagem enviada pelo usuêÂ¡rio, seêÂ§êÂµes opcionais, atêÂ© seis projetos/artigos, salvamento local, histêÂ³rico de sessêÂ£o, importar/exportar JSON, exportar um êÂºnico HTML com cenas e fontes incluêÂ­das, guia e publicaêÂ§êÂ£o do prêÂ³prio editor no GitHub Pages.

**Modelos:** êârbita (portfêÂ³lio com portal geomêÂ©trico), Forma (agêÂªncia com fita escultêÂ³rica), Caderno (publicaêÂ§êÂ£o com livro tridimensional). Os conteêÂºdos de demonstraêÂ§êÂ£o sêÂ£o identificados como exemplos. A V1 nêÂ£o reproduz o astronauta articulado nem oferece tour arquitetêÂ´nico.

**Arquitetura:** React/Vite para o editor; Three.js para cenas locais originais; runtime compartilhado entre prêÂ©via e HTML exportado; configuraêÂ§êÂ£o estrita com versêÂ£o de schema, sem execuêÂ§êÂ£o de cêÂ³digo de usuêÂ¡rio. Armazenamento local pode falhar ou ser apagado: exportaêÂ§êÂ£o JSON êÂ© o backup portêÂ¡til.

**CritêÂ©rios de aceite:** personalizar, recarregar e recuperar rascunho; desfazer/refazer; rejeitar JSON invêÂ¡lido e URLs executêÂ¡veis; rolagem reversêÂ­vel; texto disponêÂ­vel sem WebGL; preferêÂªncia de movimento reduzido; exportar e abrir HTML offline; navegaêÂ§êÂ£o, busca e leitura do modelo editorial funcionando; testes em desktop e celular. Publicar app/guia e registrar nos catêÂ¡logos ARCKHê.

**Fora desta versêÂ£o:** chat/LLM, geraêÂ§êÂ£o de assets, conta, sincronizaêÂ§êÂ£o, checkout real, CMS, hospedagem dos sites de cada visitante e promessas de conversêÂ£o comercial.

## V2 ê¢â¬â Biblioteca e projetos

**V2.0 implementada:** demonstraêÂ§êÂµes em pêÂ¡ginas prêÂ³prias, biblioteca de projetos, criaêÂ§êÂ£o/renomeaêÂ§êÂ£o/duplicaêÂ§êÂ£o, arquivo/restauraêÂ§êÂ£o, busca e filtros, backup JSON completo, atêÂ© cinco versêÂµes salvas, migraêÂ§êÂ£o preservando rascunhos V1 e detecêÂ§êÂ£o de conflitos entre abas. Armazenamento em IndexedDB; nada êÂ© enviado a um servidor.

**V2.1 planejada:** novos blocos e ordenaêÂ§êÂ£o acessêÂ­vel de seêÂ§êÂµes.

**V2.2 planejada:** biblioteca de imagens, exportaêÂ§êÂ£o ZIP, artigos multipêÂ¡gina e metadados de publicaêÂ§êÂ£o.

**Plano detalhado e critêÂ©rios de aceite:** [PLANO-V2.md](PLANO-V2.md).

## V3 ê¢â¬â Chat de personalizaêÂ§êÂ£o

**Objetivo:** permitir pedidos como ê¢â¬Åtroque a chamada e use o tema azulê¢â¬Â, mantendo a previsibilidade do editor.

**Entregas:** conversa recolhêÂ­vel; explicaêÂ§êÂ£o do que pode alterar; proposta de alteraêÂ§êÂµes com antes/depois; aplicar/rejeitar; desfazer; pedidos ambêÂ­guos recebem esclarecimento; interface e chat mostram o mesmo estado.

**Arquitetura:** backend autenticado recebe contexto mêÂ­nimo e retorna operaêÂ§êÂµes tipadas sobre a configuraêÂ§êÂ£o. Validar estrutura, limites, URLs, versêÂ£o de base e capacidades do template no servidor e no cliente. Proibir HTML/JS arbitrêÂ¡rio. Chave do provedor fica somente no servidor. PolêÂ­tica de dados, cota por usuêÂ¡rio, limite de custo por pedido, cancelamento, timeout e logs sem conteêÂºdo sensêÂ­vel por padrêÂ£o.

**Aceite:** conjunto de pedidos com mudanêÂ§as esperadas, comandos fora de escopo, prompt injection em conteêÂºdo, resposta truncada, indisponibilidade e concorrêÂªncia. Nenhuma mudanêÂ§a êÂ© aplicada sem revisêÂ£o. Falha de IA preserva o trabalho e o editor segue disponêÂ­vel. Custos reais medidos antes de estabelecer preêÂ§o ou gratuidade.

**DependêÂªncias:** definir provedor, credencial segura, backend e polêÂ­tica de acesso. GitHub Pages sozinho nêÂ£o hospeda esse backend. NêÂ£o colocar chaves em JavaScript pêÂºblico ou no JSON exportado.

## V4 ê¢â¬â Produto e jornada de esculturas

**Objetivo:** acrescentar duas famêÂ­lias que exigem assets e percursos mais especêÂ­ficos.

**Produto:** modelo GLB consistente, êÂ³rbita, peêÂ§as com pivêÂ´s nomeados, sequêÂªncia de desmontagem/remontagem, variaêÂ§êÂµes reais de cor, ficha têÂ©cnica e galeria. Carrinho inicialmente demonstrativo, claramente marcado. Pagamento real exige integraêÂ§êÂ£o prêÂ³pria e testes de pedido.

**Esculturas:** quatro capêÂ­tulos num mesmo ambiente, cêÂ¢mera com caminho validado, pausas legêÂ­veis, têÂ­tulos HTML, navegaêÂ§êÂ£o direta e convite final. Assets prêÂ³prios ou licenciados; reflexos simplificados conforme dispositivo.

**ImplementaêÂ§êÂ£o:** contratos de assets (escala, pivêÂ´s, textura, orêÂ§amento de memêÂ³ria), carregamento progressivo, inventêÂ¡rio de licenêÂ§as, nêÂ­veis de detalhe e imagens alternativas. Suporte a sequêÂªncias de imagens para cêÂ¢mera fixa, identificado como outra têÂ©cnica.

**Aceite:** peêÂ§as retornam êÂ  posiêÂ§êÂ£o inicial; sem atravessar geometria; rolagem inversa coerente; prêÂ³ximo capêÂ­tulo compreensêÂ­vel; comportamento aceitêÂ¡vel em aparelhos de referêÂªncia documentados; botêÂµes e variantes testados.

**DependêÂªncias:** pipeline de produêÂ§êÂ£o e revisêÂ£o humana de assets; nêÂ£o depender de novas geraêÂ§êÂµes para cada visitante.

## V5 ê¢â¬â Narrativas e arquitetura

**HistêÂ³ria interativa:** capêÂ­tulos, bifurcaêÂ§êÂ£o, persistêÂªncia da escolha, reinêÂ­cio, dois finais verificêÂ¡veis, êÂ¡udio somente mediante aêÂ§êÂ£o explêÂ­cita e versêÂ£o textual completa.

**Arquitetura:** exterior/interior consistentes, tour guiado, êÂ³rbita manual, retorno ao tour sem salto, separaêÂ§êÂ£o de pavimentos, materiais e iluminaêÂ§êÂ£o. Plantas ou modelos fornecidos delimitam o projeto; exemplos fictêÂ­cios recebem rêÂ³tulo de conceito.

**Aceite:** ambos os finais e retorno aos capêÂ­tulos funcionam; cêÂ¢mera nunca atravessa paredes; selecionar pavimentos e voltar ao tour mantêÂ©m coerêÂªncia; projetos conceituais nêÂ£o aparecem como obras reais.

**DependêÂªncias:** V4 e assets especializados. O astronauta articulado/vidro pode entrar como experiêÂªncia adicional apêÂ³s um protêÂ³tipo prêÂ³prio; nêÂ£o êÂ© requisito escondido dos modelos bêÂ¡sicos.

## V6 ê¢â¬â PublicaêÂ§êÂ£o e colaboraêÂ§êÂ£o

**Objetivo:** publicar sites dos usuêÂ¡rios e manter histêÂ³rico compartilhado.

**Entregas:** contas, espaêÂ§os de trabalho, permissêÂµes, convite a colaboradores, histêÂ³rico remoto, domêÂ­nio/subdomêÂ­nio, rascunho e versêÂ£o pêÂºblica separados, prêÂ©via de publicaêÂ§êÂ£o e rollback. IntegraêÂ§êÂ£o opcional com GitHub mediante autorizaêÂ§êÂ£o do usuêÂ¡rio.

**Arquitetura:** armazenamento de projetos/arquivos, jobs de build isolados, proveniêÂªncia de assets, quotas, auditoria, backups e polêÂ­tica de retenêÂ§êÂ£o. PublicaêÂ§êÂ£o com operaêÂ§êÂ£o idempotente e status verificêÂ¡vel. CobranêÂ§a apenas apêÂ³s definir custos, limites e suporte.

**Aceite:** isolamento entre contas; alteraêÂ§êÂµes simultêÂ¢neas resolvidas sem perda silenciosa; restauraêÂ§êÂ£o de backup e rollback exercitados; falha de build nêÂ£o substitui o site publicado; revogaêÂ§êÂ£o de acesso funciona.

**DependêÂªncias:** definir hospedagem, autenticaêÂ§êÂ£o, responsabilidades operacionais e orêÂ§amento. A publicaêÂ§êÂ£o desta V1 no portal nêÂ£o significa que o sistema jêÂ¡ publica sites dos visitantes.

## Backlog transversal

- Acessibilidade: teclado, foco, contraste, movimento reduzido e alternativa sem WebGL em toda versêÂ£o.
- SeguranêÂ§a: validar entradas e URLs, preservar escape contextual e limites de arquivos; chat nunca executa cêÂ³digo recebido.
- Desempenho: medir em aparelho mêÂ³vel e conexêÂ£o limitados; suspender renderizaêÂ§êÂ£o fora de tela/aba oculta; nunca bloquear leitura pelo 3D.
- Qualidade: teste automatizado de fluxos crêÂ­ticos, revisêÂ£o visual, manutenêÂ§êÂ£o de dependêÂªncias e documentaêÂ§êÂ£o de limitaêÂ§êÂµes.
- DistribuiêÂ§êÂ£o: app pêÂºblico, guia ARCKHê, repositêÂ³rio e catêÂ¡logos atualizados apenas com recursos entregues.

## Ordem recomendada

V1 ê¢â â V2.0 (disponêÂ­vel) ê¢â â uso real ê¢â â V2.1ê¢â¬âV2.2 ê¢â â V3. V4 e V5 ampliam a biblioteca apêÂ³s estabilizar o contrato de assets. V6 requer decisêÂ£o operacional separada. Sem estimativas artificiais de minutos ou promessa de preêÂ§o por site.
