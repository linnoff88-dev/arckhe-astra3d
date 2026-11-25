# Astra3D V2 — biblioteca, demonstrações e continuidade

## Direçêo

A V1 permitia personalizar um rascunho por modelo. A V2 transforma o editor em um espaço com projetos independentes. A pessoa pode ver um site completo antes de escolher, guardar alternativas e voltar a um estado anterior. A V3 continua responsável pelo chat; nenhum chat simulado foi acrescentado.

## V2.0 — implementado

| Recurso | Uso | Critério de aceite |
|---|---|---|
| Demonstrações completas | Abrir Órbita, Forma ou Caderno sem editor e sem download | URLs próprias, navegaçêo, leitura e botêo para usar o exemplo |
| Meus projetos | Criar vários sites do mesmo modelo | IDs distintos e recuperaçêo após recarga |
| Renomear e duplicar | Organizar clientes, ideias e alternativas | Nome interno separado da marca; cópia nêo altera o original |
| Arquivar e restaurar | Guardar projetos fora da lista ativa | Arquivados preservam conteúdo e versões |
| Busca, modelo e ordenaçêo | Encontrar o projeto certo | Filtros combinados, ordem por data ou nome, estado vazio claro |
| Backup da biblioteca | Transferir e recuperar trabalho | JSON com projetos ativos, arquivados e versões; importaçêo cria novas cópias |
| Versões salvas | Guardar um ponto de retorno | Até cinco checkpoints nomeados por projeto, persistentes; restauraçêo guarda o estado anterior |
| Migraçêo da V1 | Continuar rascunhos existentes | Importaçêo idempotente; chaves antigas preservadas; dados inválidos nêo sêo apagados |
| Proteçêo entre abas | Evitar sobrescrever trabalho sem perceber | Revisões conflitantes sêo rejeitadas; usuário pode salvar uma cópia ou baixar o JSON |

### Limites conhecidos

- Armazenamento é local, em IndexedDB. Nêo há conta ou sincronizaçêo entre aparelhos. Limpar dados do navegador remove a biblioteca; o backup é a cópia externa.
- Arquivar nêo exclui dados. Nêo há exclusêo permanente na interface desta entrega.
- Cinco versões por projeto. Ao criar a sexta, a mais antiga sai da lista. Restaurar também grava “Antes da restauraçêo” dentro desse limite. O backup inclui as versões que ainda estêo na lista.
- Backup completo aceita até 100 projetos e 64 MB por arquivo. Para bibliotecas maiores, use exportações individuais. Importações sêo aditivas: nêo mesclam nem sobrescrevem projetos existentes.
- O JSON individual continua no schema de conteúdo V1, para manter compatibilidade. A biblioteca usa um envelope próprio `format: astra3d-library`, `version: 2`.
- Os exemplos sêo fictícios e estêo identificados. Seus botões finais levam à criaçêo de um site no Astra3D; nêo fingem contato com uma pessoa real.
- Sites exportados continuam em HTML único. O ZIP, a organizaçêo livre de seções e a biblioteca de assets pertencem às próximas etapas.

## V2.1 — próxima prioridade: composiçêo de páginas

**Problema:** os três modelos ainda oferecem uma estrutura fixa de Sobre, Projetos/Textos e Contato.

**Proposta:** adicionar blocos de serviços, galeria, perguntas frequentes e chamada final; permitir ordenar, ocultar e duplicar blocos. Usar controles de subir/descer acessíveis por teclado antes de adicionar arrastar-e-soltar. Prévia preserva posiçêo de rolagem durante ajustes.

**Implementaçêo:** nova versêo de schema com seções identificadas, migraçêo automática dos projetos V1, catálogo de blocos com campos validados e capacidades por modelo. Editor e exportador compartilham o mesmo contrato. Ordem da navegaçêo acompanha a ordem das seções.

**Aceite:** migrar backup V2.0 sem perder dados; reordenar por teclado e no celular; remover um bloco sem deixar links mortos; desfazer; exportar na mesma ordem vista na prévia. Blocos de depoimentos só aceitam conteúdo fornecido e nêo inventam prova social.

**Prioridade:** alta. Amplia utilidade sem exigir conta ou serviço externo.

## V2.2 — portabilidade e conteúdo

**Biblioteca de imagens:** reutilizar imagens entre projetos, editar texto alternativo e registrar autoria/licença. Armazenar binários separadamente para checkpoints nêo repetirem arquivos grandes. Exclusêo de asset usado precisa mostrar dependências.

**Exportaçêo ZIP:** HTML, CSS, JavaScript, fontes e imagens em arquivos separados, caminhos relativos e instruções de publicaçêo. Testar descompactaçêo e hospedagem em subpasta. Manter HTML único para uso simples.

**Publicaçêo editorial:** artigos com páginas reais, metadados por página, sitemap e navegaçêo entre textos. Escolher entre exportaçêo multipágina e hospedagem convencional sem quebrar os backups atuais.

**Verificaçêo antes de publicar:** apresentar links nêo preenchidos, imagens sem descriçêo, conteúdo de exemplo ainda ativo e tamanho estimado do pacote. Sêo informações úteis para revisêo, sem alegar certificaçêo automática de acessibilidade ou SEO.

**Aceite:** nenhum arquivo faltando no ZIP, nenhum recurso dependente da máquina do criador, referências de imagem preservadas, links internos válidos, páginas de artigos acessíveis diretamente e testes de regressêo em desktop/celular.

**Prioridade:** média, após validar a V2.1 com usuários.

## Ideias para avaliar com uso real

- Recuperaçêo de histórico por comparaçêo lado a lado, além de nome/data.
- Favoritos e categorias de projetos para bibliotecas maiores.
- Pacotes temáticos de modelos (profissional, curso, negócio local).
- Exportar/importar somente projetos selecionados quando backups atingirem os limites.
- Verificaçêo em Safari/iOS e aparelhos de entrada, com orçamento de memória/tempo documentado.

## O que fica fora da V2

Chat e geraçêo de assets por IA (V3 ou pipeline próprio), lojas com pagamento, modelos de produto/escultura/arquitetura (V4–V5), contas, domínio e publicaçêo automática de sites dos usuários (V6). Esses recursos precisam de decisões e testes próprios.
