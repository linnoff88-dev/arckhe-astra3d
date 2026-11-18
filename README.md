# Astra3D

**ðŸ‡§ðŸ‡· [PortuguÃªs](README.md) Â· ðŸ‡ºðŸ‡¸ [English](README.en.md) Â· ðŸ‡ªðŸ‡¸ [EspaÃ±ol](README.es.md)**

Um estÃºdio visual para personalizar e exportar sites com cenas 3D originais.

**[Abrir o editor](https://inematds.github.io/astra3d/)** Â· **[Guia de uso](https://inematds.github.io/astra3d/guia/)** Â· **[Plano de todas as versÃµes](docs/PLANO-VERSOES.md)**

![Astra3D â€” crie seu site](capa/capa.png)

## DisponÃ­vel na V2.0

- Ã“rbita (portfÃ³lio), Forma (agÃªncia) e Caderno (publicaÃ§Ã£o).
- Editor visual com textos, imagem local, temas, fontes, movimento e seÃ§Ãµes.
- PrÃ©via desktop/celular usando o mesmo HTML da exportaÃ§Ã£o.
- AtÃ© seis projetos ou artigos; detalhes de leitura; busca/categoria no Caderno.
- Biblioteca com projetos independentes, renomeaÃ§Ã£o, duplicaÃ§Ã£o, arquivo/restauraÃ§Ã£o, busca e filtros.
- AtÃ© cinco versÃµes salvas por projeto, alÃ©m de desfazer/refazer durante a sessÃ£o.
- Backup JSON de toda a biblioteca e importaÃ§Ã£o como novas cÃ³pias.
- MigraÃ§Ã£o dos rascunhos V1 e detecÃ§Ã£o de conflito entre abas.
- [DemonstraÃ§Ã£o Ã“rbita](https://inematds.github.io/astra3d/demos/portfolio/), [Forma](https://inematds.github.io/astra3d/demos/agency/) e [Caderno](https://inematds.github.io/astra3d/demos/journal/): sites completos sem o editor.
- ImportaÃ§Ã£o/exportaÃ§Ã£o JSON e download de um HTML independente, com fontes e cena incluÃ­das.
- Movimento reduzido e conteÃºdo HTML acessÃ­vel mesmo sem WebGL.

NÃ£o exige conta nem chave de IA. O chat, os quatro modelos avanÃ§ados e a publicaÃ§Ã£o automÃ¡tica de sites dos visitantes estÃ£o **planejados, nÃ£o implementados**. [Veja o plano V1â€“V6](docs/PLANO-VERSOES.md).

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

O build gera o runtime 3D localmente e publica o editor, o guia e os planos em `dist/`. `src/generated` nÃ£o Ã© versionado. O workflow `.github/workflows/pages.yml` publica via GitHub Actions.

## Uso e dados

Explore uma demonstraÃ§Ã£o â†’ crie um projeto â†’ personalize â†’ salve uma versÃ£o â†’ exporte HTML. Guarde o backup da biblioteca em Meus projetos. Renomeie o HTML para `index.html` e envie a uma hospedagem estÃ¡tica. Os rascunhos nÃ£o sÃ£o backups remotos: limpar o navegador os apaga. O editor nÃ£o envia imagens ou conteÃºdo a um servidor. Links externos sÃ£o definidos por quem cria o site.

O aviso de conteÃºdo de exemplo vem ativado; desative somente apÃ³s substituir os textos demonstrativos. NÃ£o hÃ¡ coleta de e-mail ou checkout fictÃ­cio.

## DocumentaÃ§Ã£o

- [Detalhes da V2.0 e prÃ³ximos recursos V2.1â€“V2.2](docs/PLANO-V2.md)
- [Arquitetura e contrato de configuraÃ§Ã£o](docs/ARQUITETURA.md)
- [Planos e critÃ©rios de aceite](docs/PLANO-VERSOES.md)
- [Guia](guia/index.html)
- [CrÃ©ditos e assets](docs/CREDITOS.md)

## LicenÃ§a

CÃ³digo original sob MIT. Bibliotecas e fontes mantÃªm suas prÃ³prias licenÃ§as; veja os crÃ©ditos. O PDF de referÃªncia nÃ£o Ã© redistribuÃ­do.

---

Projeto adaptado da comunidade INEMA TDS - Marca Arckhe