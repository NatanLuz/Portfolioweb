import { useEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  CodeXml,
  ArrowUpRight,
  ArrowDown,
  Download,
  Pause,
  Play,
  MoveHorizontal,
  Menu,
  X,
  Mail,
  Braces,
  Plus,
  Minus,
} from "lucide-react";
import cv from "../CurriculoNatanDaLuzCandido.pdf";
import poster from "./poster.webp";
import "./new.css";
const marks = import.meta.glob("./marks/*.svg", {
  eager: true,
  import: "default",
});
const github = "https://github.com/NatanLuz",
  linkedin = "https://www.linkedin.com/in/natandaluz/",
  email = "natandaluz01@gmail.com";
const projects = [
  [
    "PetSystem V3",
    "Freelance · evolução autoral",
    "Modernizei um sistema de petshop para reunir agenda, clientes e atendimentos em um só lugar.",
    "Como separar o acesso da recepção e da equipe clínica?",
    "A partir do sistema que desenvolvi para um cliente, reconstruí a aplicação com uma API Laravel e uma interface React. A V3 mostra a evolução técnica do trabalho original.",
    "Uso Sanctum na autenticação e permissões por perfil para controlar as ações sobre animais e atendimentos. Uma questão que quero discutir é como testar conflitos na agenda.",
    "Laravel · React · MySQL · Sanctum",
    "Petsystemv3",
  ],
  [
    "Meu Saldo Certo",
    "Autoral",
    "Criei uma ferramenta para acompanhar receitas e despesas e comparar os gastos de cada mês.",
    "Como manter as transações separadas por conta?",
    "Organizei os lançamentos por categoria e período. O painel ajuda a comparar receitas e despesas.",
    "As Policies controlam o acesso aos lançamentos. Form Requests validam os dados antes da gravação. O desafio é manter os mesmos totais nos gráficos e nos lançamentos.",
    "PHP · Laravel · MySQL · PHPUnit",
    "meu-saldo-certo",
  ],
  [
    "Corte Azul T.E.A.",
    "Cliente real",
    "Desenvolvi o site de uma barbearia inclusiva para que as famílias possam informar necessidades antes da visita.",
    "Como adaptar um formulário às respostas da família?",
    "Dividi a ficha de atendimento em cinco etapas com perguntas condicionais e integrei o contato pelo WhatsApp. O site está disponível para visita.",
    "Separei as validações por etapa e usei JavaScript para exibir os campos relevantes. A navegação precisa preservar as respostas quando o usuário volta uma etapa.",
    "HTML · CSS · JavaScript",
    "ProjetoCorteAzulTea",
  ],
  [
    "Barbex SaaS",
    "Colaboração",
    "Contribuo no backend de um sistema de gestão de barbearias desenvolvido em equipe.",
    "Como integrar o backend ao trabalho da equipe?",
    "Minha parte envolve validar os dados e criar APIs para a interface de gestão de serviços e agendamentos.",
    "Trabalho com migrations e relacionamentos Eloquent, validações e integração das APIs REST com React. O código da equipe é privado.",
    "Laravel · MySQL · APIs REST",
  ],
];
function Art({ dev }) {
  const ref = useRef(),
    model = useRef();
  const [paused, set] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [ready, show] = useState(false);
  useEffect(() => {
    let live = true;
    import("./sculpture")
      .then(({ mount }) => {
        if (
          !live ||
          !ref.current.getContext("webgl2", { alpha: true, antialias: true })
        )
          return;
        model.current = mount(ref.current, dev);
        show(true);
      })
      .catch(() => show(false));
    return () => {
      live = false;
      model.current?.dispose();
    };
  }, [dev]);
  useEffect(() => {
    if (ready) model.current.pause(paused);
  }, [paused, ready]);
  return (
    <div className="art">
      <div className="orbit" />
      <div className="orbit second" />
      {!ready && <img src={poster} alt="" />}
      <canvas
        ref={ref}
        tabIndex={ready ? 0 : -1}
        aria-label="Escultura 3D. Use as setas esquerda e direita para girar."
      />
      {ready && (
        <div className="controls">
          <MoveHorizontal size={16} /> Arraste para girar{" "}
          <button
            onClick={() => set(!paused)}
            aria-label={paused ? "Iniciar rotação" : "Pausar rotação"}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      )}
    </div>
  );
}
export default function Portfolio() {
  const [dev, change] = useState(() => location.hash === "#dev"),
    [menu, toggle] = useState(false),
    [open, expand] = useState(-1);
  useEffect(() => {
    function route() {
      change(location.hash === "#dev");
      expand(-1);
      toggle(false);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  function jump(id) {
    toggle(false);
    document.getElementById(id).focus({ preventScroll: true });
    document.getElementById(id).scrollIntoView();
  }
  return (
    <div className={dev ? "dev" : ""} id="inicio" tabIndex={-1}>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <button
          className="logo"
          aria-label="Início"
          onClick={() => jump("inicio")}
        >
          NL<span>.</span>
        </button>
        <nav className={menu ? "visible" : ""}>
          {[
            ["inicio", "Início"],
            ["projetos", "Projetos"],
            ["sobre", dev ? "Colaboração" : "Sobre"],
            ["stack", "Tecnologias"],
          ].map(([id, title]) => (
            <button key={id} onClick={() => jump(id)}>
              {title}
            </button>
          ))}
        </nav>
        <button className="contact" onClick={() => jump("contato")}>
          Vamos conversar <ArrowUpRight size={17} />
        </button>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <section className="hero">
          <div className="intro">
            <div className="switch">
              <a aria-current={!dev ? "page" : undefined} href="#recrutador">
                <BriefcaseBusiness /> Recrutador
              </a>
              <a aria-current={dev ? "page" : undefined} href="#dev">
                <CodeXml /> Dev
              </a>
            </div>
            <div key={String(dev)} className="enter">
              <h1>
                Natan da Luz<span>.</span>
              </h1>
              <h2>{dev ? "Backend & APIs" : "Desenvolvedor Full Stack"}</h2>
              <p>
                {dev
                  ? "Uso Laravel e React. Gosto de trocar ideias sobre APIs, testes e arquitetura de software."
                  : "Crio sistemas com PHP, Laravel e React. Meu foco é o backend, da modelagem de dados às APIs."}
              </p>
              <div className="actions">
                <button className="primary" onClick={() => jump("projetos")}>
                  {dev ? "Explorar código" : "Ver projetos"} <ArrowDown />
                </button>
                {dev ? (
                  <a href={github}>
                    Meu GitHub <ArrowUpRight />
                  </a>
                ) : (
                  <a href={cv} download="Natan-da-Luz-Candido.pdf">
                    <Download /> Baixar currículo
                  </a>
                )}
              </div>
            </div>
          </div>
          <Art key={String(dev)} dev={dev} />
        </section>
        <section className="stack" id="stack" tabIndex={-1}>
          {["PHP", "Laravel", "React", "MySQL", "Python", "APIs REST"].map(
            (name, i) => (
              <div key={name}>
                {i === 5 ? (
                  <Braces />
                ) : (
                  <img
                    src={marks["./marks/" + name.toLowerCase() + ".svg"]}
                    alt=""
                  />
                )}
                {name}
              </div>
            ),
          )}
        </section>
        <section className="block" id="projetos" tabIndex={-1}>
          <h2>
            {dev ? "Por dentro do código" : "Projetos em destaque"}
            <span>.</span>
          </h2>
          {projects.map(
            (
              [title, type, outcome, question, result, tech, stack, repo],
              i,
            ) => (
              <article key={title}>
                <button
                  aria-expanded={open === i}
                  onClick={() => expand(open === i ? -1 : i)}
                >
                  <div>
                    <small>{type}</small>
                    <h3>{title}</h3>
                  </div>
                  <p>{dev ? question : outcome}</p>
                  {open === i ? <Minus /> : <Plus />}
                </button>
                {open === i && (
                  <div className="details enter">
                    <p>{dev ? tech : result}</p>
                    <strong>{stack}</strong>
                    <div className="links">
                      {repo && (
                        <a href={github + "/" + repo}>
                          Ver código <ArrowUpRight />
                        </a>
                      )}
                      {i === 2 && (
                        <a href="https://projeto-corte-azul-tea.vercel.app/">
                          Visitar site <ArrowUpRight />
                        </a>
                      )}
                      <a
                        href={
                          "mailto:" +
                          email +
                          "?subject=" +
                          encodeURIComponent("Sobre o " + title)
                        }
                      >
                        {dev ? "Comentar por e-mail" : "Falar sobre o projeto"}{" "}
                        <Mail />
                      </a>
                    </div>
                  </div>
                )}
              </article>
            ),
          )}
        </section>
        <section className="block" id="sobre" tabIndex={-1}>
          <h2>
            {dev ? "Vamos construir juntos?" : "Sobre mim"}
            <span>{!dev && "."}</span>
          </h2>
          <p>
            {dev
              ? "Tenho interesse em projetos colaborativos, freelas e voluntariado. Posso contribuir com APIs REST, modelagem de dados e testes. Também estudo Python para automação e dados."
              : "Sou Natan da Luz Cândido, de Santa Catarina. Trabalho como freelancer desde 2025 e busco uma vaga júnior em desenvolvimento Full Stack ou backend. Minha experiência em suporte técnico me ajuda a investigar problemas junto aos usuários."}
          </p>
          <p>
            {dev
              ? "Se quiser trocar uma ideia, me conte o problema que o projeto resolve e onde precisa de ajuda."
              : "Sou técnico em Informática para Internet pelo SENAC e curso Sistemas de Informação na UNESC. Também estudo Python para automação e dados."}
          </p>
        </section>
        <footer id="contato" tabIndex={-1}>
          <h2>{dev ? "Trocar uma ideia" : "Vamos conversar?"}</h2>
          <div className="links">
            <a href="./classic.html">Versão anterior · Idiomas e temas <ArrowUpRight /></a>
            <a href={"mailto:" + email}>
              {email} <Mail />
            </a>
            <a href={linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
            <a href={github}>
              GitHub <ArrowUpRight />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
