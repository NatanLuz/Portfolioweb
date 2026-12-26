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
const projects = [
  {
    name: "PetSystem V3",
    repo: "Petsystemv3",
    tags: ["Laravel", "React", "MySQL", "Sanctum"],
    pt: "Gestão de agenda e atendimentos veterinários com acessos separados para recepção, veterinários e administração.",
    en: "Veterinary appointments and visits with separate access for receptionists, vets and administrators.",
    fr: "Gestion des rendez-vous et consultations avec des accès distincts pour l’accueil, les vétérinaires et la direction.",
  },
  {
    name: "Meu Saldo Certo",
    repo: "meu-saldo-certo",
    tags: ["PHP", "Laravel", "MySQL", "Chart.js"],
    pt: "Painel de finanças pessoais para comparar receitas e despesas por período e acompanhar o saldo.",
    en: "A personal finance dashboard for comparing income and expenses over time and tracking the balance.",
    fr: "Un tableau de bord pour comparer les revenus et les dépenses par période et suivre le solde.",
  },
  {
    name: "EscalaSimples",
    repo: "EscalaSimples",
    tags: ["Laravel", "React", "Inertia.js", "MySQL"],
    pt: "Aplicação em desenvolvimento para organizar jornadas, escalas e folgas da equipe em um calendário mensal.",
    en: "An app in development for planning team shifts, work hours and days off on a monthly calendar.",
    fr: "Application en développement pour planifier les horaires et les jours de repos sur un calendrier mensuel.",
  },
  {
    name: "Corte Azul T.E.A.",
    repo: "ProjetoCorteAzulTea",
    tags: ["HTML", "CSS", "JavaScript"],
    pt: "Site de uma barbearia inclusiva com ficha em cinco etapas para as famílias informarem necessidades antes da visita.",
    en: "An inclusive barbershop website with a five-step form for families to share individual needs before a visit.",
    fr: "Site d’un salon inclusif avec un formulaire en cinq étapes pour préciser les besoins avant la visite.",
  },
  {
    name: "Botpress + n8n",
    repo: "chatbot-webhook-integration-botpress-n8n",
    tags: ["Botpress", "n8n", "Webhooks", "JSON"],
    pt: "Simulação de atendimento em que o chatbot envia dados por webhook e recebe a resposta de um fluxo do n8n.",
    en: "A customer service simulation where a chatbot sends data via webhook and receives a reply from an n8n workflow.",
    fr: "Simulation de support où un chatbot envoie des données par webhook et reçoit une réponse via n8n.",
  },
  {
    name: "Amazon Product Scraper",
    repo: "amazon_scraper_fullstackAPI",
    tags: ["Node.js", "Express", "Axios", "JSDOM"],
    pt: "API que recebe um termo de busca e extrai dados dos produtos encontrados na Amazon para exibição na interface.",
    en: "An API that takes a search term and extracts Amazon product data for display in a web interface.",
    fr: "Une API qui extrait les données des produits trouvés sur Amazon à partir d’une recherche et les affiche sur le Web.",
  },
];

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
          {projects.map((project) => (
            <li key={project.repo}>
              <h3>
                <a href={github + "/" + project.repo}>
                  {project.name}
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 4h6v6m0-6L10 14m0-9H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5" />
                  </svg>
                </a>
              </h3>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p>{project[language]}</p>
            </li>
          ))}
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
