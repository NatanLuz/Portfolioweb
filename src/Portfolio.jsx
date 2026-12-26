import pet from "../img/petsystemv3.jpeg";
import balance from "../img/Meusaldocerto.PNG";
import video from "../img/Petsystem.mp4";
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
    key: "petSystemV3",
    name: "PetSystem V3",
    tags: ["Laravel", "React", "Sanctum"],
    url: github + "/Petsystemv3",
    features: [1, 4, 5, 6],
    copy: {
      pt: "Modernizei o sistema de uma clínica veterinária com acessos distintos para recepção, veterinários e administração.",
      en: "I rebuilt a veterinary clinic system with separate access for receptionists, vets and administrators.",
      fr: "J’ai modernisé un logiciel vétérinaire avec des accès distincts pour l’accueil, les vétérinaires et la direction.",
    },
  },
  {
    key: "balance",
    name: "Meu Saldo Certo",
    tags: ["PHP", "Laravel", "MySQL", "Chart.js"],
    url: github + "/meu-saldo-certo",
    features: [2, 3, 4, 5],
    copy: {
      pt: "Criei um painel de finanças pessoais para comparar receitas e despesas por período e acompanhar o saldo.",
      en: "I built a personal finance dashboard to compare income and expenses over time and track the balance.",
      fr: "J’ai créé un tableau de bord pour comparer les revenus et les dépenses par période et suivre le solde.",
    },
  },
  {
    key: "corteAzul",
    name: "Corte Azul T.E.A.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://projeto-corte-azul-tea.vercel.app/",
    features: [1, 2, 4],
    copy: {
      pt: "Desenvolvi uma ficha em cinco etapas para as famílias informarem as necessidades de atendimento antes da visita à barbearia.",
      en: "I built a five-step form so families can share individual needs before a visit to the barbershop.",
      fr: "J’ai créé un formulaire en cinq étapes pour que les familles puissent préciser leurs besoins avant la visite au salon.",
    },
  },
  {
    key: "petSystem",
    name: "PetSystem V2",
    tags: ["PHP", "MySQL"],
    features: [1, 4, 6],
    copy: {
      pt: "Reuni clientes, animais, serviços e agendamentos em um sistema para um petshop. Essa versão serviu de base para a V3.",
      en: "I brought customers, pets, services and bookings together for a pet shop. This version became the foundation for V3.",
      fr: "J’ai regroupé clients, animaux, services et rendez-vous pour une animalerie. Cette version a servi de base à la V3.",
    },
  },
];
function Project({ project }) {
  const { language, t } = useTranslation();
  const { key, name, tags, url, copy, features } = project;
  return (
    <article>
      <h3>
        {url ? (
          <a href={url}>
            {name}
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          name
        )}
      </h3>
      <div className="tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <p>{copy[language]}</p>
      <details>
        <summary>{t("projects.details")}</summary>
        <ul>
          {features.map((i) => (
            <li key={i}>{t("projects." + key + ".feature" + i)}</li>
          ))}
        </ul>
        {["balance", "petSystemV3"].includes(key) && (
          <img
            loading="lazy"
            src={key === "balance" ? balance : pet}
            alt={t("projects." + key + ".image.alt")}
          />
        )}
        {key === "petSystem" && (
          <video
            controls
            playsInline
            preload="none"
            src={video}
            aria-label={t("projects.petSystem.video.title")}
          />
        )}
      </details>
    </article>
  );
}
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
        <div className="grid">
          {projects.map((p) => (
            <Project key={p.key} project={p} />
          ))}
        </div>
        <a className="more" href={github + "?tab=repositories"}>
          {t("projects.viewMore")} ↗
        </a>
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
