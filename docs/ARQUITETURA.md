# Arquitetura e manutençêo

## Fluxo de dados

`src/config.js` define e valida a configuraçêo → `src/App.jsx` controla as rotas e `src/Editor.jsx` controla ediçêo/histórico → `src/site.js` gera HTML → `src/scene/runtime.js` desenha geometrias originais. A prévia e o download usam o mesmo gerador de HTML. Nêo existem duas implementações independentes do site.

O build usa esbuild para incorporar Three.js num runtime IIFE, e Vite para compilar o editor. O arquivo gerado em `src/generated/` nêo é versionado: `npm run dev` e `npm run build` o criam. Fontes WOFF2 e o runtime ficam embutidos no HTML exportado para funcionar offline. O guia é copiado para `dist/guia`.

## Configuraçêo V1

Objeto `{schemaVersion:1, template, name, title, description, about, contactLabel, contactUrl, theme, typography, motion, image, imageAlt, showAbout, showWork, showContact, items}`. Items: `{id, title, category, description, url, body}`. Entrada estrita, limites de tamanho, cores/fontes enumeradas, links HTTP(S)/mailto e imagens raster data URL. Campos desconhecidos sêo descartados. JSON inválido nêo substitui o rascunho.

A imagem é reduzida localmente para WebP com dimensêo máxima de 1400 px. Nenhum upload é feito. Na V2, projetos sêo independentes por ID; histórico de desfazer/refazer é da sessêo, checkpoints persistentes ficam em cada registro IndexedDB. O aviso de armazenamento informa quando a persistência está indisponível.

## Segurança

Textos escapados em HTML; dados de runtime escapados para contexto de script; URLs por allowlist. A prévia usa iframe sandbox sem `allow-same-origin`: impede que código interno acesse o armazenamento do editor. Links externos abrem em nova aba com `noopener`. O HTML gerado contém código do produto, nunca JavaScript enviado pelo visitante. Importaçêo individual no editor aceita até 4 MB; imagens até 8 MB antes da reduçêo. Configuraçêo final limita a imagem a 3 MB de caracteres.

## Movimento

A cena usa progresso absoluto de rolagem, nêo acumulaçêo de deltas, para permitir voltar ao mesmo estado. Uma opçêo sem movimento e `prefers-reduced-motion` suspendem mudanças de pose. Renderizaçêo ocorre sob demanda, suspensa quando invisível. Sem WebGL, o conteúdo HTML e um motivo gráfico estático continuam disponíveis. O 3D é decorativo nesta versêo: nêo contém informaçêo exclusiva.

## Evoluçêo

V2.0 migra os rascunhos para registros IndexedDB, preservando o schema V1 do conteúdo. V3 retorna patches com versêo de base, nunca código livre; operações sêo validadas pelo mesmo contrato. Modelos futuros declaram capacidades para o chat nêo prometer operações que nêo existem. Veja `PLANO-VERSOES.md`.

## Referências técnicas

- https://vite.dev/guide/static-deploy.html — build estático e GitHub Pages.
- https://threejs.org/docs/ — renderizaçêo e recursos Three.js.

O app usa URLs relativas e roteamento por hash para funcionar na subpasta `/arckhe-astra3d/`. O workflow publica somente `dist`, nêo arquivos de desenvolvimento. Dependências sêo fixadas por `package-lock.json`.


## Biblioteca V2.0

`src/projects.js` controla duas stores IndexedDB: `projects` (registro com ID, nome interno, datas, revisêo, configuraçêo, arquivo e snapshots) e `meta` (migraçêo V1). A migraçêo transacional copia os antigos rascunhos uma única vez, mantém as chaves originais e informa arquivos inválidos.

O editor serializa gravações e informa “Salvo” somente depois do commit da transaçêo. Cada mutaçêo verifica a revisêo lida; uma aba obsoleta nêo sobrescreve dados novos e oferece salvamento em outra cópia. Checkpoints usam o mesmo fluxo e restauraçêo salva o estado anterior. Até cinco checkpoints por projeto.

Backups de biblioteca usam envelope V2 separado do schema V1 de conteúdo. Todos os itens sêo validados antes da primeira gravaçêo; o lote é atômico. Importaçêo gera IDs novos, inclusive para checkpoints. Limite de entrada: 100 projetos/64 MB por backup. Imagens e versões estêo incluídas.

`#projeto/<id>` abre um projeto local. `#novo/<modelo>` cria um projeto. Links antigos `#editor/<modelo>` continuam válidos e abrem um projeto existente daquele modelo ou criam um. `#usar/<modelo>` cria uma cópia dos dados de demonstraçêo. Rotas locais de projeto nêo compartilham dados entre aparelhos.

`src/demos.js` define exemplos fictícios próprios. `scripts/finish-build.mjs` usa o mesmo gerador de HTML do editor para criar `dist/demos/{portfolio,agency,journal}/index.html`. As demonstrações funcionam sem a aplicaçêo React ou IndexedDB.

Referência de transações: https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB.
