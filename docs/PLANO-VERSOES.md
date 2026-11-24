# Astra3D â€” plano de todas as versÃµes

DecisÃ£o de produto, 13/09/2026. A sequÃªncia abaixo Ã© um plano de evoluÃ§Ã£o, nÃ£o uma previsÃ£o de prazo. V1 e V2.0 estÃ£o implementadas; V2.1â€“V2.2 e V3â€“V6 dependem dos critÃ©rios e integraÃ§Ãµes indicados. O produto Ã© uma biblioteca prÃ³pria, inspirada nas famÃ­lias de experiÃªncias do material fornecido, sem redistribuir o prompt pack.

## VisÃ£o e fluxo

Escolher um modelo â†’ personalizar â†’ visualizar â†’ exportar/publicar. A interface visual opera primeiro; o chat serÃ¡ um segundo modo de editar a MESMA configuraÃ§Ã£o validada. A pessoa mantÃ©m o controle, vÃª mudanÃ§as antes de aplicÃ¡-las e pode desfazer.

## V1 â€” EstÃºdio local (implementaÃ§Ã£o inicial)

**Pessoa atendida:** profissional, agÃªncia ou autor que precisa colocar seu conteÃºdo num site apresentÃ¡vel.

**Entregas:** galeria com trÃªs modelos, editor Ã  esquerda e prÃ©via Ã  direita, desktop/celular, cores e fontes em combinaÃ§Ãµes testadas, intensidade de movimento, imagem enviada pelo usuÃ¡rio, seÃ§Ãµes opcionais, atÃ© seis projetos/artigos, salvamento local, histÃ³rico de sessÃ£o, importar/exportar JSON, exportar um Ãºnico HTML com cenas e fontes incluÃ­das, guia e publicaÃ§Ã£o do prÃ³prio editor no GitHub Pages.

**Modelos:** Ã“rbita (portfÃ³lio com portal geomÃ©trico), Forma (agÃªncia com fita escultÃ³rica), Caderno (publicaÃ§Ã£o com livro tridimensional). Os conteÃºdos de demonstraÃ§Ã£o sÃ£o identificados como exemplos. A V1 nÃ£o reproduz o astronauta articulado nem oferece tour arquitetÃ´nico.

**Arquitetura:** React/Vite para o editor; Three.js para cenas locais originais; runtime compartilhado entre prÃ©via e HTML exportado; configuraÃ§Ã£o estrita com versÃ£o de schema, sem execuÃ§Ã£o de cÃ³digo de usuÃ¡rio. Armazenamento local pode falhar ou ser apagado: exportaÃ§Ã£o JSON Ã© o backup portÃ¡til.

**CritÃ©rios de aceite:** personalizar, recarregar e recuperar rascunho; desfazer/refazer; rejeitar JSON invÃ¡lido e URLs executÃ¡veis; rolagem reversÃ­vel; texto disponÃ­vel sem WebGL; preferÃªncia de movimento reduzido; exportar e abrir HTML offline; navegaÃ§Ã£o, busca e leitura do modelo editorial funcionando; testes em desktop e celular. Publicar app/guia e registrar nos catÃ¡logos ARCKHÉ.

**Fora desta versÃ£o:** chat/LLM, geraÃ§Ã£o de assets, conta, sincronizaÃ§Ã£o, checkout real, CMS, hospedagem dos sites de cada visitante e promessas de conversÃ£o comercial.

## V2 â€” Biblioteca e projetos

**V2.0 implementada:** demonstraÃ§Ãµes em pÃ¡ginas prÃ³prias, biblioteca de projetos, criaÃ§Ã£o/renomeaÃ§Ã£o/duplicaÃ§Ã£o, arquivo/restauraÃ§Ã£o, busca e filtros, backup JSON completo, atÃ© cinco versÃµes salvas, migraÃ§Ã£o preservando rascunhos V1 e detecÃ§Ã£o de conflitos entre abas. Armazenamento em IndexedDB; nada Ã© enviado a um servidor.

**V2.1 planejada:** novos blocos e ordenaÃ§Ã£o acessÃ­vel de seÃ§Ãµes.

**V2.2 planejada:** biblioteca de imagens, exportaÃ§Ã£o ZIP, artigos multipÃ¡gina e metadados de publicaÃ§Ã£o.

**Plano detalhado e critÃ©rios de aceite:** [PLANO-V2.md](PLANO-V2.md).

## V3 â€” Chat de personalizaÃ§Ã£o

**Objetivo:** permitir pedidos como â€œtroque a chamada e use o tema azulâ€, mantendo a previsibilidade do editor.

**Entregas:** conversa recolhÃ­vel; explicaÃ§Ã£o do que pode alterar; proposta de alteraÃ§Ãµes com antes/depois; aplicar/rejeitar; desfazer; pedidos ambÃ­guos recebem esclarecimento; interface e chat mostram o mesmo estado.

**Arquitetura:** backend autenticado recebe contexto mÃ­nimo e retorna operaÃ§Ãµes tipadas sobre a configuraÃ§Ã£o. Validar estrutura, limites, URLs, versÃ£o de base e capacidades do template no servidor e no cliente. Proibir HTML/JS arbitrÃ¡rio. Chave do provedor fica somente no servidor. PolÃ­tica de dados, cota por usuÃ¡rio, limite de custo por pedido, cancelamento, timeout e logs sem conteÃºdo sensÃ­vel por padrÃ£o.

**Aceite:** conjunto de pedidos com mudanÃ§as esperadas, comandos fora de escopo, prompt injection em conteÃºdo, resposta truncada, indisponibilidade e concorrÃªncia. Nenhuma mudanÃ§a Ã© aplicada sem revisÃ£o. Falha de IA preserva o trabalho e o editor segue disponÃ­vel. Custos reais medidos antes de estabelecer preÃ§o ou gratuidade.

**DependÃªncias:** definir provedor, credencial segura, backend e polÃ­tica de acesso. GitHub Pages sozinho nÃ£o hospeda esse backend. NÃ£o colocar chaves em JavaScript pÃºblico ou no JSON exportado.

## V4 â€” Produto e jornada de esculturas

**Objetivo:** acrescentar duas famÃ­lias que exigem assets e percursos mais especÃ­ficos.

**Produto:** modelo GLB consistente, Ã³rbita, peÃ§as com pivÃ´s nomeados, sequÃªncia de desmontagem/remontagem, variaÃ§Ãµes reais de cor, ficha tÃ©cnica e galeria. Carrinho inicialmente demonstrativo, claramente marcado. Pagamento real exige integraÃ§Ã£o prÃ³pria e testes de pedido.

**Esculturas:** quatro capÃ­tulos num mesmo ambiente, cÃ¢mera com caminho validado, pausas legÃ­veis, tÃ­tulos HTML, navegaÃ§Ã£o direta e convite final. Assets prÃ³prios ou licenciados; reflexos simplificados conforme dispositivo.

**ImplementaÃ§Ã£o:** contratos de assets (escala, pivÃ´s, textura, orÃ§amento de memÃ³ria), carregamento progressivo, inventÃ¡rio de licenÃ§as, nÃ­veis de detalhe e imagens alternativas. Suporte a sequÃªncias de imagens para cÃ¢mera fixa, identificado como outra tÃ©cnica.

**Aceite:** peÃ§as retornam Ã  posiÃ§Ã£o inicial; sem atravessar geometria; rolagem inversa coerente; prÃ³ximo capÃ­tulo compreensÃ­vel; comportamento aceitÃ¡vel em aparelhos de referÃªncia documentados; botÃµes e variantes testados.

**DependÃªncias:** pipeline de produÃ§Ã£o e revisÃ£o humana de assets; nÃ£o depender de novas geraÃ§Ãµes para cada visitante.

## V5 â€” Narrativas e arquitetura

**HistÃ³ria interativa:** capÃ­tulos, bifurcaÃ§Ã£o, persistÃªncia da escolha, reinÃ­cio, dois finais verificÃ¡veis, Ã¡udio somente mediante aÃ§Ã£o explÃ­cita e versÃ£o textual completa.

**Arquitetura:** exterior/interior consistentes, tour guiado, Ã³rbita manual, retorno ao tour sem salto, separaÃ§Ã£o de pavimentos, materiais e iluminaÃ§Ã£o. Plantas ou modelos fornecidos delimitam o projeto; exemplos fictÃ­cios recebem rÃ³tulo de conceito.

**Aceite:** ambos os finais e retorno aos capÃ­tulos funcionam; cÃ¢mera nunca atravessa paredes; selecionar pavimentos e voltar ao tour mantÃ©m coerÃªncia; projetos conceituais nÃ£o aparecem como obras reais.

**DependÃªncias:** V4 e assets especializados. O astronauta articulado/vidro pode entrar como experiÃªncia adicional apÃ³s um protÃ³tipo prÃ³prio; nÃ£o Ã© requisito escondido dos modelos bÃ¡sicos.

## V6 â€” PublicaÃ§Ã£o e colaboraÃ§Ã£o

**Objetivo:** publicar sites dos usuÃ¡rios e manter histÃ³rico compartilhado.

**Entregas:** contas, espaÃ§os de trabalho, permissÃµes, convite a colaboradores, histÃ³rico remoto, domÃ­nio/subdomÃ­nio, rascunho e versÃ£o pÃºblica separados, prÃ©via de publicaÃ§Ã£o e rollback. IntegraÃ§Ã£o opcional com GitHub mediante autorizaÃ§Ã£o do usuÃ¡rio.

**Arquitetura:** armazenamento de projetos/arquivos, jobs de build isolados, proveniÃªncia de assets, quotas, auditoria, backups e polÃ­tica de retenÃ§Ã£o. PublicaÃ§Ã£o com operaÃ§Ã£o idempotente e status verificÃ¡vel. CobranÃ§a apenas apÃ³s definir custos, limites e suporte.

**Aceite:** isolamento entre contas; alteraÃ§Ãµes simultÃ¢neas resolvidas sem perda silenciosa; restauraÃ§Ã£o de backup e rollback exercitados; falha de build nÃ£o substitui o site publicado; revogaÃ§Ã£o de acesso funciona.

**DependÃªncias:** definir hospedagem, autenticaÃ§Ã£o, responsabilidades operacionais e orÃ§amento. A publicaÃ§Ã£o desta V1 no portal nÃ£o significa que o sistema jÃ¡ publica sites dos visitantes.

## Backlog transversal

- Acessibilidade: teclado, foco, contraste, movimento reduzido e alternativa sem WebGL em toda versÃ£o.
- SeguranÃ§a: validar entradas e URLs, preservar escape contextual e limites de arquivos; chat nunca executa cÃ³digo recebido.
- Desempenho: medir em aparelho mÃ³vel e conexÃ£o limitados; suspender renderizaÃ§Ã£o fora de tela/aba oculta; nunca bloquear leitura pelo 3D.
- Qualidade: teste automatizado de fluxos crÃ­ticos, revisÃ£o visual, manutenÃ§Ã£o de dependÃªncias e documentaÃ§Ã£o de limitaÃ§Ãµes.
- DistribuiÃ§Ã£o: app pÃºblico, guia ARCKHÉ, repositÃ³rio e catÃ¡logos atualizados apenas com recursos entregues.

## Ordem recomendada

V1 â†’ V2.0 (disponÃ­vel) â†’ uso real â†’ V2.1â€“V2.2 â†’ V3. V4 e V5 ampliam a biblioteca apÃ³s estabilizar o contrato de assets. V6 requer decisÃ£o operacional separada. Sem estimativas artificiais de minutos ou promessa de preÃ§o por site.
