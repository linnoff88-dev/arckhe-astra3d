# Astra3D

**ðŸ‡§ðŸ‡· [PortuguÃªs](README.md) Â· ðŸ‡ºðŸ‡¸ [English](README.en.md) Â· ðŸ‡ªðŸ‡¸ [EspaÃ±ol](README.es.md)**

Un estudio visual para personalizar y exportar sitios con escenas 3D originales.

**[Abrir el editor](https://linnoff88-dev.github.io/ Â· **[GuÃ­a de uso](https://linnoff88-dev.github.io/ Â· **[Plan de todas las versiones](docs/PLANO-VERSOES.md)**

![Astra3D â€” crea tu sitio](capa/capa.png)

## Disponible en la V2.0

- Ã“rbita (portafolio), Forma (agencia) y Caderno (publicaciÃ³n).
- Editor visual con textos, imagen local, temas, fuentes, movimiento y secciones.
- Vista previa en computadora y celular usando el mismo HTML de la exportaciÃ³n.
- Hasta seis proyectos o artÃ­culos; detalles de lectura; bÃºsqueda/categorÃ­a en Caderno.
- Biblioteca con proyectos independientes, cambio de nombre, duplicaciÃ³n, archivado/restauraciÃ³n, bÃºsqueda y filtros.
- Hasta cinco versiones guardadas por proyecto, ademÃ¡s de deshacer/rehacer durante la sesiÃ³n.
- Copia de seguridad JSON de toda la biblioteca e importaciÃ³n como nuevas copias.
- MigraciÃ³n de los borradores V1 y detecciÃ³n de conflictos entre pestaÃ±as.
- [DemostraciÃ³n Ã“rbita](https://linnoff88-dev.github.io/ [Forma](https://linnoff88-dev.github.io/ y [Caderno](https://linnoff88-dev.github.io/ sitios completos sin el editor.
- ImportaciÃ³n/exportaciÃ³n JSON y descarga de un HTML independiente, con fuentes y escena incluidas.
- Movimiento reducido y contenido HTML accesible incluso sin WebGL.

No requiere cuenta ni clave de IA. El chat, los cuatro modelos avanzados y la publicaciÃ³n automÃ¡tica de sitios de los visitantes estÃ¡n **planificados, no implementados**. [Consulta el plan V1â€“V6](docs/PLANO-VERSOES.md).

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

La compilaciÃ³n genera el runtime 3D localmente y publica el editor, la guÃ­a y los planes en `dist/`. `src/generated` no estÃ¡ versionado. El workflow `.github/workflows/pages.yml` publica mediante GitHub Actions.

## Uso y datos

Explora una demostraciÃ³n â†’ crea un proyecto â†’ personalÃ­zalo â†’ guarda una versiÃ³n â†’ exporta el HTML. Guarda la copia de seguridad de la biblioteca en Mis proyectos. Cambia el nombre del HTML a `index.html` y sÃºbelo a un alojamiento estÃ¡tico. Los borradores no son copias de seguridad remotas: al limpiar el navegador, se borran. El editor no envÃ­a imÃ¡genes ni contenido a un servidor. Quien crea el sitio define los enlaces externos.

El aviso de contenido de ejemplo viene activado; desactÃ­valo solo despuÃ©s de reemplazar los textos de demostraciÃ³n. No hay recopilaciÃ³n de correos electrÃ³nicos ni checkout ficticio.

## DocumentaciÃ³n

- [Detalles de la V2.0 y prÃ³ximas funciones V2.1â€“V2.2](docs/PLANO-V2.md)
- [Arquitectura y contrato de configuraciÃ³n](docs/ARQUITETURA.md)
- [Planes y criterios de aceptaciÃ³n](docs/PLANO-VERSOES.md)
- [GuÃ­a](guia/index.html)
- [CrÃ©ditos y assets](docs/CREDITOS.md)

## Licencia

CÃ³digo original bajo MIT. Las bibliotecas y fuentes conservan sus propias licencias; consulta los crÃ©ditos. El PDF de referencia no se redistribuye.
