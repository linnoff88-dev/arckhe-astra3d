# Astra3D

**ê°Å¸â¡Â§ê°Å¸â¡Â· [PortuguêÂªs](README.md) êÂ· ê°Å¸â¡Âºê°Å¸â¡Â¸ [English](README.en.md) êÂ· ê°Å¸â¡Âªê°Å¸â¡Â¸ [EspaêÂ±ol](README.es.md)**

Um estêÂºdio visual para personalizar e exportar sites com cenas 3D originais.

**[Abrir o editor](https://linnoff88-dev.github.io/ êÂ· **[Guia de uso](https://linnoff88-dev.github.io/ êÂ· **[Plano de todas as versêÂµes](docs/PLANO-VERSOES.md)**

![Astra3D ê¢â¬â crie seu site](capa/capa.png)

## DisponêÂ­vel na V2.0

- êârbita (portfêÂ³lio), Forma (agêÂªncia) e Caderno (publicaêÂ§êÂ£o).
- Editor visual com textos, imagem local, temas, fontes, movimento e seêÂ§êÂµes.
- PrêÂ©via desktop/celular usando o mesmo HTML da exportaêÂ§êÂ£o.
- AtêÂ© seis projetos ou artigos; detalhes de leitura; busca/categoria no Caderno.
- Biblioteca com projetos independentes, renomeaêÂ§êÂ£o, duplicaêÂ§êÂ£o, arquivo/restauraêÂ§êÂ£o, busca e filtros.
- AtêÂ© cinco versêÂµes salvas por projeto, alêÂ©m de desfazer/refazer durante a sessêÂ£o.
- Backup JSON de toda a biblioteca e importaêÂ§êÂ£o como novas cêÂ³pias.
- MigraêÂ§êÂ£o dos rascunhos V1 e detecêÂ§êÂ£o de conflito entre abas.
- [DemonstraêÂ§êÂ£o êârbita](https://linnoff88-dev.github.io/ [Forma](https://linnoff88-dev.github.io/ e [Caderno](https://linnoff88-dev.github.io/ sites completos sem o editor.
- ImportaêÂ§êÂ£o/exportaêÂ§êÂ£o JSON e download de um HTML independente, com fontes e cena incluêÂ­das.
- Movimento reduzido e conteêÂºdo HTML acessêÂ­vel mesmo sem WebGL.

NêÂ£o exige conta nem chave de IA. O chat, os quatro modelos avanêÂ§ados e a publicaêÂ§êÂ£o automêÂ¡tica de sites dos visitantes estêÂ£o **planejados, nêÂ£o implementados**. [Veja o plano V1ê¢â¬âV6](docs/PLANO-VERSOES.md).

## Desenvolvimento

Node.js 22.12+ ou 24 e npm.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
npx playwright install chromium
npm run test:e2e
```

O build gera o runtime 3D localmente e publica o editor, o guia e os planos em `dist/`. `src/generated` nêÂ£o êÂ© versionado. O workflow `.github/workflows/pages.yml` publica via GitHub Actions.

## Uso e dados

Explore uma demonstraêÂ§êÂ£o ê¢â â crie um projeto ê¢â â personalize ê¢â â salve uma versêÂ£o ê¢â â exporte HTML. Guarde o backup da biblioteca em Meus projetos. Renomeie o HTML para `index.html` e envie a uma hospedagem estêÂ¡tica. Os rascunhos nêÂ£o sêÂ£o backups remotos: limpar o navegador os apaga. O editor nêÂ£o envia imagens ou conteêÂºdo a um servidor. Links externos sêÂ£o definidos por quem cria o site.

O aviso de conteêÂºdo de exemplo vem ativado; desative somente apêÂ³s substituir os textos demonstrativos. NêÂ£o hêÂ¡ coleta de e-mail ou checkout fictêÂ­cio.

## DocumentaêÂ§êÂ£o

- [Detalhes da V2.0 e prêÂ³ximos recursos V2.1ê¢â¬âV2.2](docs/PLANO-V2.md)
- [Arquitetura e contrato de configuraêÂ§êÂ£o](docs/ARQUITETURA.md)
- [Planos e critêÂ©rios de aceite](docs/PLANO-VERSOES.md)
- [Guia](guia/index.html)
- [CrêÂ©ditos e assets](docs/CREDITOS.md)

## LicenêÂ§a

CêÂ³digo original sob MIT. Bibliotecas e fontes mantêÂªm suas prêÂ³prias licenêÂ§as; veja os crêÂ©ditos. O PDF de referêÂªncia nêÂ£o êÂ© redistribuêÂ­do.

---

Projeto adaptado da comunidade ARCKHê TDS - ARCKHÉe