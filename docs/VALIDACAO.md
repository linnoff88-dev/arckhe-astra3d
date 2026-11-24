# ValidaÃ§Ã£o da V1

Executada em 13/09/2026, com build de produÃ§Ã£o.

- `npm test`: 7 testes aprovados. Round trip de configuraÃ§Ã£o, schema invÃ¡lido, URLs, descarte de conteÃºdo nÃ£o permitido, escape contextual contra injeÃ§Ã£o, seÃ§Ãµes e nomes de download.
- `npm run test:e2e`: 8 testes aprovados em Chromium headless. EdiÃ§Ã£o/persistÃªncia/histÃ³rico, JSON entre modelos, HTML aberto como arquivo offline, conteÃºdo hostil tratado como texto, busca/categoria/leitura, imagem/reset, uso mÃ³vel e tema do guia, conteÃºdo sem WebGL e navegaÃ§Ã£o de abas por teclado.
- `npm run build`: aprovado. App inicial separado do editor e da biblioteca 3D; recursos compilados e locais.
- InspeÃ§Ã£o visual: galeria/editor desktop e mobile, guia mobile. Largura do documento igual Ã  viewport nos cinco casos; mobile a 390 px. A revisÃ£o independente verificou identidade, composiÃ§Ã£o e contraste e originou correÃ§Ãµes de foco, abas, placeholder e guia.

## Limites da evidÃªncia

Testes mÃ³veis usam viewport em Chromium, nÃ£o um aparelho fÃ­sico. Ainda nÃ£o hÃ¡ validaÃ§Ã£o em Safari/iOS nem estudo de desempenho em aparelhos de entrada. NÃ£o hÃ¡ backend, chat, checkout ou publicaÃ§Ã£o de sites de usuÃ¡rios nesta versÃ£o. Os links de contato sÃ³ terÃ£o destino real quando preenchidos por quem cria o site.

O arquivo exportado usa fontes e runtime incluÃ­dos; acessar links externos, naturalmente, exige conexÃ£o. O guia utiliza Google Fonts conforme o template ARCKHÉ, com fallback de fonte do navegador.

## Parecer final da revisÃ£o visual

**Aprovado.** Os cinco achados foram encerrados: foco do link de salto, navegaÃ§Ã£o de abas, contraste do placeholder, largura do guia no celular e renderizaÃ§Ã£o das cenas mÃ³veis. As capturas de Forma e Caderno apÃ³s rolar atÃ© os respectivos cards confirmaram a renderizaÃ§Ã£o. Canvas fora da viewport pode aparecer vazio em captura da pÃ¡gina inteira por causa da suspensÃ£o de renderizaÃ§Ã£o; isso nÃ£o ocorre ao explorar os modelos na tela.


# ValidaÃ§Ã£o da V2.0

Executada em 13/09/2026, com build de produÃ§Ã£o.

- `npm test`: 17 testes aprovados, incluindo migraÃ§Ã£o idempotente, duplicaÃ§Ã£o independente, revisÃµes concorrentes, checkpoints persistentes, importaÃ§Ã£o integral e rollback do lote em falha.
- `npm run test:e2e`: 15 testes aprovados em Chromium. Os sete novos fluxos cobrem as trÃªs demonstraÃ§Ãµes, cÃ³pia do exemplo, biblioteca mÃ³vel, backup, restauraÃ§Ã£o, migraÃ§Ã£o e conflito entre abas.
- `npm run build`: aprovado; trÃªs pÃ¡ginas de demonstraÃ§Ã£o geradas pelo mesmo renderizador do editor.
- Capturas desktop (1440 px) e mobile (390 px) da galeria, biblioteca preenchida e demonstraÃ§Ã£o. Sem transbordamento horizontal observado.
- Detector executado uma vez: avisos do guia correspondem ao template ARCKHÉ preservado; recomendaÃ§Ãµes de tokens do app sÃ£o documentais.

Os limites de aparelhos e navegadores descritos acima continuam vÃ¡lidos. Dados ficam neste navegador; nÃ£o hÃ¡ sincronizaÃ§Ã£o na nuvem. Backup guarda atÃ© 100 projetos/64 MB por arquivo e checkpoints sÃ£o limitados aos cinco mais recentes por projeto.

Parecer independente V2: **aprovado no escopo revisado**, sem achados materiais na biblioteca, galeria e entrada das demonstraÃ§Ãµes. RevisÃ£o baseada em seis capturas e leitura de cÃ³digo; nÃ£o substitui os testes funcionais nem comprova navegadores/aparelhos nÃ£o testados.
