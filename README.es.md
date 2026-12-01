ï»¿# Astra3D

**ê°Å¸â¡Â§ê°Å¸â¡Â· [PortuguêÂªs](README.md) êÂ· ê°Å¸â¡Âºê°Å¸â¡Â¸ [English](README.en.md) êÂ· ê°Å¸â¡Âªê°Å¸â¡Â¸ [EspaêÂ±ol](README.es.md)**

Un estudio visual para personalizar y exportar sitios con escenas 3D originales.

**[Abrir el editor](https://linnoff88-dev.github.io/arckhe-astra3d/ êÂ· **[GuêÂ­a de uso](https://linnoff88-dev.github.io/arckhe-astra3d/ êÂ· **[Plan de todas las versiones](docs/PLANO-VERSOES.md)**

![Astra3D ê¢â¬â crea tu sitio](capa/capa.png)

## Disponible en la V2.0

- êârbita (portafolio), Forma (agencia) y Caderno (publicaciêÂ³n).
- Editor visual con textos, imagen local, temas, fuentes, movimiento y secciones.
- Vista previa en computadora y celular usando el mismo HTML de la exportaciêÂ³n.
- Hasta seis proyectos o artêÂ­culos; detalles de lectura; bêÂºsqueda/categorêÂ­a en Caderno.
- Biblioteca con proyectos independientes, cambio de nombre, duplicaciêÂ³n, archivado/restauraciêÂ³n, bêÂºsqueda y filtros.
- Hasta cinco versiones guardadas por proyecto, ademêÂ¡s de deshacer/rehacer durante la sesiêÂ³n.
- Copia de seguridad JSON de toda la biblioteca e importaciêÂ³n como nuevas copias.
- MigraciêÂ³n de los borradores V1 y detecciêÂ³n de conflictos entre pestaêÂ±as.
- [DemostraciêÂ³n êârbita](https://linnoff88-dev.github.io/arckhe-astra3d/ [Forma](https://linnoff88-dev.github.io/arckhe-astra3d/ y [Caderno](https://linnoff88-dev.github.io/arckhe-astra3d/ sitios completos sin el editor.
- ImportaciêÂ³n/exportaciêÂ³n JSON y descarga de un HTML independiente, con fuentes y escena incluidas.
- Movimiento reducido y contenido HTML accesible incluso sin WebGL.

No requiere cuenta ni clave de IA. El chat, los cuatro modelos avanzados y la publicaciêÂ³n automêÂ¡tica de sitios de los visitantes estêÂ¡n **planificados, no implementados**. [Consulta el plan V1ê¢â¬âV6](docs/PLANO-VERSOES.md).

## Desarrollo

Node.js 22.12+ o 24 y npm.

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

La compilaciêÂ³n genera el runtime 3D localmente y publica el editor, la guêÂ­a y los planes en `dist/`. `src/generated` no estêÂ¡ versionado. El workflow `.github/workflows/pages.yml` publica mediante GitHub Actions.

## Uso y datos

Explora una demostraciêÂ³n ê¢â â crea un proyecto ê¢â â personalêÂ­zalo ê¢â â guarda una versiêÂ³n ê¢â â exporta el HTML. Guarda la copia de seguridad de la biblioteca en Mis proyectos. Cambia el nombre del HTML a `index.html` y sêÂºbelo a un alojamiento estêÂ¡tico. Los borradores no son copias de seguridad remotas: al limpiar el navegador, se borran. El editor no envêÂ­a imêÂ¡genes ni contenido a un servidor. Quien crea el sitio define los enlaces externos.

El aviso de contenido de ejemplo viene activado; desactêÂ­valo solo despuêÂ©s de reemplazar los textos de demostraciêÂ³n. No hay recopilaciêÂ³n de correos electrêÂ³nicos ni checkout ficticio.

## DocumentaciêÂ³n

- [Detalles de la V2.0 y prêÂ³ximas funciones V2.1ê¢â¬âV2.2](docs/PLANO-V2.md)
- [Arquitectura y contrato de configuraciêÂ³n](docs/ARQUITETURA.md)
- [Planes y criterios de aceptaciêÂ³n](docs/PLANO-VERSOES.md)
- [GuêÂ­a](guia/index.html)
- [CrêÂ©ditos y assets](docs/CREDITOS.md)

## Licencia

CêÂ³digo original bajo MIT. Las bibliotecas y fuentes conservan sus propias licencias; consulta los crêÂ©ditos. El PDF de referencia no se redistribuye.
