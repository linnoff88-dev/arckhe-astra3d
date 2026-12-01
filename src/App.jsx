import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  lazy,
  Suspense,
} from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Box,
  Check,
  Monitor,
  Smartphone,
  Undo2,
  Redo2,
  Download,
  Upload,
  SlidersHorizontal,
  Type,
  Layers,
  Plus,
  Trash2,
  ImagePlus,
  X,
  BookOpen,
  Code2,
  CircleHelp,
  MessageSquare,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import {
  templates,
  themes,
  defaultConfig,
  validateConfig,
  versions,
  safeUrl,
  fileSlug,
} from "./config.js";
const ProjectRoute = lazy(() => import("./ProjectRoute.jsx"));
const Projects = lazy(() => import("./Projects.jsx"));
const Scene = lazy(() => import("./Scene.jsx"));
const REPO = "https://github.com/linnoff88-dev/arckhe-astra3d";
const GUIDE = "./guia/";
function routeFromHash() {
  const r = location.hash.slice(1);
  if (/^projeto\/[a-zA-Z0-9_-]+$/.test(r)) return r;
  if (
    /^(editor|novo|usar)\//.test(r) &&
    templates.some((t) => t.id === r.split("/")[1]) &&
    r.split("/").length === 2
  )
    return r;
  return ["versoes", "projetos"].includes(r) ? r : "modelos";
}
function Logo() {
  return (
    <a className="logo" href="#modelos" aria-label="Astra3D, modelos">
      <span className="logo-symbol">
        <Box size={21} />
      </span>
      Astra<span className="logo-light">3D</span>
    </a>
  );
}
function App() {
  const [route, setRoute] = useState(routeFromHash);
  useEffect(() => {
    const cb = () => {
      setRoute(routeFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", cb);
    return () => window.removeEventListener("hashchange", cb);
  }, []);
  const editor = /^(editor|novo|usar|projeto)\//.test(route);
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Pular para o conteêÂºdo
      </a>
      {!editor && (
        <header className="app-header">
          <Logo />
          <nav aria-label="NavegaêÂ§êÂ£o principal">
            <a
              href="#modelos"
              aria-current={route === "modelos" ? "page" : undefined}
            >
              Modelos
            </a>
            <a
              href="#projetos"
              aria-current={route === "projetos" ? "page" : undefined}
            >
              Meus projetos
            </a>
            <a
              href="#versoes"
              aria-current={route === "versoes" ? "page" : undefined}
            >
              PrêÂ³ximas versêÂµes
            </a>
            <a href={GUIDE}>
              Guia de uso <ArrowUpRight size={13} />
            </a>
          </nav>
          <a
            className="community-link"
            href="https://ARCKHê AI"
            target="_blank"
            rel="noopener noreferrer"
          >
            Uma criaêÂ§êÂ£o ARCKHê <ArrowUpRight size={14} />
          </a>
        </header>
      )}
      {editor ? (
        <Suspense
          fallback={
            <main id="main" tabIndex={-1} className="loading-editor">
              Preparando seu estêÂºdio...
            </main>
          }
        >
          <ProjectRoute key={route} route={route} />
        </Suspense>
      ) : route === "projetos" ? (
        <Suspense
          fallback={
            <main id="main" className="loading-editor">
              Abrindo sua biblioteca...
            </main>
          }
        >
          <Projects />
        </Suspense>
      ) : route === "versoes" ? (
        <Roadmap />
      ) : (
        <Gallery />
      )}
      {!editor && (
        <footer className="app-footer">
          <Logo />
          <p>Ferramentas para transformar ideias em presenêÂ§a.</p>
          <div>
            <a
              href="https://ARCKHê AI"
              target="_blank"
              rel="noopener noreferrer"
            >
              ARCKHê AI ê¢â â
            </a>
            <a href={REPO} target="_blank" rel="noopener noreferrer">
              <Code2 size={16} /> CêÂ³digo aberto
            </a>
          </div>
        </footer>
      )}
    </>
  );
}
function Gallery() {
  const [filter, setFilter] = useState("Todos");
  const categories = ["Todos", "PortfêÂ³lio", "AgêÂªncia", "PublicaêÂ§êÂ£o"];
  return (
    <main id="main" tabIndex={-1} className="gallery-main">
      <section className="gallery-intro">
        <div>
          <h1>
            Seu prêÂ³ximo site.
            <br />
            <span>Com outra dimensêÂ£o.</span>
          </h1>
          <p>
            Escolha um ponto de partida, dêÂª o seu toque
            <br className="desktop-break" /> e leve uma experiêÂªncia 3D para o
            mundo.
          </p>
        </div>
        <div className="intro-note">
          <span className="note-dot" />
          Seu conteêÂºdo. Seu site.
          <p>
            Sem conta. Sem cêÂ³digo.
            <br />
            Feito para vocêÂª experimentar.
          </p>
          <a href={GUIDE}>
            Como funciona <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <section aria-label="Biblioteca de modelos">
        <div className="library-toolbar">
          <div className="filter-group" aria-label="Filtrar modelos">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={c === filter}
              >
                {c}
              </button>
            ))}
          </div>
          <span className="model-count">3 modelos para comeêÂ§ar</span>
        </div>
        <div className="template-grid">
          {templates
            .filter((t) => filter === "Todos" || t.kind === filter)
            .map((t, i) => (
              <article className={`template-card ${t.id}`} key={t.id}>
                <a
                  className="template-visual"
                  href={`#novo/${t.id}`}
                  style={{ background: t.color }}
                  aria-label={`Personalizar ${t.name}`}
                >
                  <span className="mini-brand">
                    {t.id === "portfolio"
                      ? "um novo olhar"
                      : t.id === "agency"
                        ? "forma / estêÂºdio"
                        : "notas de um caderno"}
                  </span>
                  <span className="mini-title">
                    {t.id === "portfolio" ? (
                      <>
                        AlêÂ©m
                        <br />
                        do êÂ³bvio.
                      </>
                    ) : t.id === "agency" ? (
                      <>
                        Ideias
                        <br />
                        em forma.
                      </>
                    ) : (
                      <>
                        Entre
                        <br />
                        as ideias.
                      </>
                    )}
                  </span>
                  <div className="card-scene">
                    <Suspense fallback={<div className="scene-placeholder" />}>
                      <Scene
                        template={t.id}
                        color={
                          themes[
                            t.id === "agency"
                              ? "violet"
                              : t.id === "journal"
                                ? "clay"
                                : "sage"
                          ].art
                        }
                      />
                    </Suspense>
                  </div>
                  <span className="visual-bottom">
                    {t.kind} êÂ· 3D interativo
                    <span>
                      Explorar <ArrowUpRight size={15} />
                    </span>
                  </span>
                </a>
                <div className="template-meta">
                  <div>
                    <h2>{t.name}</h2>
                    <p>{t.description}</p>
                  </div>
                  <a
                    className="circle-link"
                    href={`#novo/${t.id}`}
                    aria-label={`Abrir editor ${t.name}`}
                  >
                    <ArrowUpRight size={21} />
                  </a>
                </div>
                <div className="template-links">
                  <a
                    href={`./demos/${t.id}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver demonstraêÂ§êÂ£o ${t.name}`}
                  >
                    Ver demonstraêÂ§êÂ£o <ExternalLink size={14} />
                  </a>
                  <a
                    href={`#novo/${t.id}`}
                    aria-label={`Criar projeto ${t.name}`}
                  >
                    Criar meu site <ArrowUpRight size={14} />
                  </a>
                </div>
                <div className="template-tags">
                  <span>{t.kind}</span>
                  <span>Responsivo</span>
                  <span>ExportêÂ¡vel</span>
                </div>
              </article>
            ))}
        </div>
      </section>
      <section className="how-strip">
        <div className="how-heading">
          <h2>Da ideia ao seu site.</h2>
          <a href={GUIDE}>
            Veja o guia completo <ArrowUpRight size={15} />
          </a>
        </div>
        <ol>
          <li>
            <span>1</span>
            <div>
              <strong>Escolha a experiêÂªncia</strong>
              <p>Comece com um modelo que combina com vocêÂª.</p>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <strong>Deixe com a sua cara</strong>
              <p>Textos, imagens e cores. Veja tudo na prêÂ©via.</p>
            </div>
          </li>
          <li>
            <span>3</span>
            <div>
              <strong>Leve para o mundo</strong>
              <p>Baixe o site pronto e publique onde preferir.</p>
            </div>
          </li>
        </ol>
      </section>
      <section className="future-strip">
        <div>
          <MessageSquare size={24} />
          <div>
            <h2>Uma conversa tambêÂ©m pode criar.</h2>
            <p>O chat de personalizaêÂ§êÂ£o faz parte dos prêÂ³ximos passos.</p>
          </div>
        </div>
        <a className="text-link" href="#versoes">
          ConheêÂ§a os planos <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}
function Roadmap() {
  return (
    <main id="main" tabIndex={-1} className="roadmap-main">
      <a className="back-link" href="#modelos">
        <ArrowLeft size={16} /> Voltar aos modelos
      </a>
      <div className="roadmap-intro">
        <h1>
          Um estêÂºdio em construêÂ§êÂ£o.
          <br />
          <span>Um caminho aberto.</span>
        </h1>
        <p>
          A V2.0 jêÂ¡ pode ser usada. Aqui estêÂ¡ a evoluêÂ§êÂ£o do projeto ê¢â¬â cada etapa
          tem entregas e critêÂ©rios prêÂ³prios, sem datas prometidas.
        </p>
        <a className="text-link" href="./docs/PLANO-VERSOES.md" download>
          Baixar o plano completo <Download size={17} />
        </a>
      </div>
      <div className="version-list">
        {versions.map((v) => (
          <article className="version-row" key={v.number}>
            <div className="version-number">
              {v.number}
              <span
                className={v.status === "DisponêÂ­vel" ? "status live" : "status"}
              >
                {v.status}
              </span>
            </div>
            <div>
              <h2>{v.title}</h2>
              <p>{v.text}</p>
            </div>
            <ul>
              {v.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <a className="secondary-button" href="./docs/PLANO-V2.md" download>
        Detalhes e prêÂ³ximas entregas da V2 <Download size={16} />
      </a>
      <p className="roadmap-footnote">
        O chat precisarêÂ¡ de um serviêÂ§o de IA e backend prêÂ³prios. A versêÂ£o atual
        funciona localmente no navegador e exporta os sites em HTML.
      </p>
    </main>
  );
}
export default App;
