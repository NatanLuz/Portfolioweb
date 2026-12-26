import { useEffect } from "react";
import { useTranslation } from "./hooks/useTranslation";
import LanguageProvider from "./contexts/LanguageContext.jsx";
import Contact from "./components/Contact";
import cv from "../CurriculoNatanDaLuzCandido.pdf";
import githubIcon from "./marks/github.svg";
import "./new.css";

const github = "https://github.com/NatanLuz";
const sections = {
  inicio: "home",
  projetos: "projects",
  tecnologias: "technologies",
  sobre: "about",
  trajetoria: "experience",
  contato: "contact",
};
const repositories = ["Petsystemv3", "meu-saldo-certo", "ProjetoCorteAzulTea"];

function Page() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (Object.hasOwn(sections, id))
      document.getElementById(id)?.scrollIntoView();
  }, []);
  const { language, changeLanguage, supportedLanguages, t } = useTranslation();
  return (
    <main id="inicio">
      <nav>
        <div>
          {Object.entries(sections).map(([id, key]) => (
            <a key={id} href={"#" + id}>
              {t("nav." + key)}
            </a>
          ))}
        </div>
        <div aria-label={t("header.languageSelector.aria")} role="group">
          {supportedLanguages.map((l) => (
            <button
              key={l}
              aria-pressed={language === l}
              onClick={() => changeLanguage(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>
      <header>
        <h1>Natan da Luz</h1>
        <p>{t("hero.role").replace(/fullstack/i, "Full Stack")}</p>
        <small>{t("hero.stack")}</small>
        <div className="social">
          <a href={github}>
            <img alt="" src={githubIcon} />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/natandaluz/">
            <b aria-hidden="true">in</b>LinkedIn
          </a>
          <a download href={cv}>
            <span aria-hidden="true">↓</span>
            {t("hero.cta.cv")}
          </a>
        </div>
      </header>
      <section id="projetos">
        <h2>{t("nav.projects")}</h2>
        <ul className="repositories">
          {repositories.map((repo) => {
            const url = github + "/" + repo;
            return (
              <li key={repo}>
                <a href={url}>{url}</a>
              </li>
            );
          })}
        </ul>
      </section>
      <section id="tecnologias">
        <h2>{t("nav.technologies")}</h2>
        {Object.entries({
          backend: "PHP · Laravel · Python · APIs REST",
          frontend: "React",
          databases: "MySQL · SQLite",
          tools: "Git · GitHub · Postman",
          ai: "LLMs · AI Agents · Claude Code · OpenAI Codex",
        }).map(([k, v]) => (
          <div className="rowTech" key={k}>
            <strong>{t("technologies." + k)}</strong>
            {v}
          </div>
        ))}
      </section>
      <section id="sobre">
        <h2>{t("about.title")}</h2>
        {t("about.intro")
          .split("\n\n")
          .filter((_, i) => [0, 2, 4].includes(i))
          .map((s) => (
            <p key={s}>{s}</p>
          ))}
        <p>
          {t("about.languages.english")} · {t("about.languages.englishLevel")}
        </p>
      </section>
      <section id="trajetoria">
        <h2>{t("experience.title")}</h2>
        {["freelance", "barbex", "dufrio"].map((k) => {
          const prefix = "experience.professional." + k + ".";
          return (
            <details key={k}>
              <summary>
                {t(prefix + "organization")} · {t(prefix + "role")}
              </summary>
              <p>{t(prefix + "description")}</p>
              {k !== "dufrio" && <p>{t(prefix + "additionalDescription")}</p>}
            </details>
          );
        })}
        <h3>{t("experience.education.title")}</h3>
        {["informationSystems", "webTechnician"].map((k) => {
          const prefix = "experience.education." + k + ".";
          return (
            <p key={k}>
              {t(prefix + "course")} · {t(prefix + "institution")} ·{" "}
              {t(prefix + "status")}
            </p>
          );
        })}
      </section>
      <Contact />
      <footer>
        {t("footer.credit")}
        <a href="#inicio">{t("nav.home")} ↑</a>
      </footer>
    </main>
  );
}
export default function Portfolio() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
