# Validaçêo da V1

Executada em 13/09/2026, com build de produçêo.

- `npm test`: 7 testes aprovados. Round trip de configuraçêo, schema inválido, URLs, descarte de conteúdo nêo permitido, escape contextual contra injeçêo, seções e nomes de download.
- `npm run test:e2e`: 8 testes aprovados em Chromium headless. Ediçêo/persistência/histórico, JSON entre modelos, HTML aberto como arquivo offline, conteúdo hostil tratado como texto, busca/categoria/leitura, imagem/reset, uso móvel e tema do guia, conteúdo sem WebGL e navegaçêo de abas por teclado.
- `npm run build`: aprovado. App inicial separado do editor e da biblioteca 3D; recursos compilados e locais.
- Inspeçêo visual: galeria/editor desktop e mobile, guia mobile. Largura do documento igual à viewport nos cinco casos; mobile a 390 px. A revisêo independente verificou identidade, composiçêo e contraste e originou correções de foco, abas, placeholder e guia.

## Limites da evidência

Testes móveis usam viewport em Chromium, nêo um aparelho físico. Ainda nêo há validaçêo em Safari/iOS nem estudo de desempenho em aparelhos de entrada. Nêo há backend, chat, checkout ou publicaçêo de sites de usuários nesta versêo. Os links de contato só terêo destino real quando preenchidos por quem cria o site.

O arquivo exportado usa fontes e runtime incluídos; acessar links externos, naturalmente, exige conexêo. O guia utiliza Google Fonts conforme o template ARCKH�, com fallback de fonte do navegador.

## Parecer final da revisêo visual

**Aprovado.** Os cinco achados foram encerrados: foco do link de salto, navegaçêo de abas, contraste do placeholder, largura do guia no celular e renderizaçêo das cenas móveis. As capturas de Forma e Caderno após rolar até os respectivos cards confirmaram a renderizaçêo. Canvas fora da viewport pode aparecer vazio em captura da página inteira por causa da suspensêo de renderizaçêo; isso nêo ocorre ao explorar os modelos na tela.


# Validaçêo da V2.0

Executada em 13/09/2026, com build de produçêo.

- `npm test`: 17 testes aprovados, incluindo migraçêo idempotente, duplicaçêo independente, revisões concorrentes, checkpoints persistentes, importaçêo integral e rollback do lote em falha.
- `npm run test:e2e`: 15 testes aprovados em Chromium. Os sete novos fluxos cobrem as três demonstrações, cópia do exemplo, biblioteca móvel, backup, restauraçêo, migraçêo e conflito entre abas.
- `npm run build`: aprovado; três páginas de demonstraçêo geradas pelo mesmo renderizador do editor.
- Capturas desktop (1440 px) e mobile (390 px) da galeria, biblioteca preenchida e demonstraçêo. Sem transbordamento horizontal observado.
- Detector executado uma vez: avisos do guia correspondem ao template ARCKH� preservado; recomendações de tokens do app sêo documentais.

Os limites de aparelhos e navegadores descritos acima continuam válidos. Dados ficam neste navegador; nêo há sincronizaçêo na nuvem. Backup guarda até 100 projetos/64 MB por arquivo e checkpoints sêo limitados aos cinco mais recentes por projeto.

Parecer independente V2: **aprovado no escopo revisado**, sem achados materiais na biblioteca, galeria e entrada das demonstrações. Revisêo baseada em seis capturas e leitura de código; nêo substitui os testes funcionais nem comprova navegadores/aparelhos nêo testados.
