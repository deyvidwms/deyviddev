export type Lang = "en" | "pt";

type Role = {
  period: string;
  title: string;
  company: string;
  summary: string[];
  stack?: string[];
};

type Content = {
  htmlLang: string;
  pageTitle: string;
  nav: { experience: string; about: string; contact: string; main: string };
  languageLabel: string;
  hero: {
    lead: string;
    body: string;
    seeExperience: string;
    linkedin: string;
    portraitAlt: string;
    showPhoto: string;
    showAvatar: string;
  };
  experienceTitle: string;
  // Newest first. One paragraph per delivery: what, how, what for.
  experience: Role[];
  sideProjects: [before: string, after: string];
  about: { title: string; bio: string; education: string };
  stack: { area: string; tools: string[] }[];
  contact: { title: string; linkedin: string; github: string };
};

export const content: Record<Lang, Content> = {
  en: {
    htmlLang: "en",
    pageTitle: "Deyvid William, product engineer",
    nav: {
      experience: "Experience",
      about: "About",
      contact: "Contact",
      main: "Main",
    },
    languageLabel: "Language",
    hero: {
      lead: "Product engineer at Kaizen Mentoria, based in Natal, Brazil.",
      body: "I build AI-native products that cut costs and manual work. At Kaizen I helped create the IT area from scratch, and I've been building for the web since 2019, from React to Python.",
      seeExperience: "See experience",
      linkedin: "LinkedIn profile",
      portraitAlt: "Portrait of Deyvid William",
      showPhoto: "Show photo",
      showAvatar: "Show avatar",
    },
    experienceTitle: "Experience",
    experience: [
      {
        period: "Mar 2026 – now",
        title: "Product Engineer",
        company: "Kaizen Mentoria",
        summary: [
          "I design and build AI-native products for the sales and teaching teams. I redesigned the LLM data analysis pipeline with DSPy and routing between models, cutting the cost of each analysis by about 10 times and saving the company more than R$20,000 a month.",
          "I created the sales conversation analysis: the system collects WhatsApp messages, transcribes audio and evaluates each conversation with AI, showing leadership how the team performs and which objections customers raise.",
          "I also automated lead classification. The wait, a median of 11 hours, became immediate, and the engine was right on 96.6% of the leads it classified during validation.",
        ],
        stack: ["Claude", "DSPy", "Python", "React"],
      },
      {
        period: "Feb 2025 – Mar 2026",
        title: "Senior Full Stack Developer",
        company: "Kaizen Mentoria",
        summary: [
          "I helped create the company's IT area from scratch. I mapped how each team worked, chose the technologies and architecture, and took the platforms from implementation through testing to deployment.",
          "I led the front-end of the platform that brings classes, lessons, study routines and student goals together, in React and TypeScript, giving a company with no systems of its own a single place to run its operation.",
        ],
        stack: ["React", "TypeScript", "Django REST Framework"],
      },
      {
        period: "Jun 2024 – Sep 2025",
        title: "Mid-level Full Stack Developer",
        company: "Instituto Metrópole Digital, UFRN",
        summary: [
          "I was an invited specialist on research projects with a multinational technology company. I integrated AI into web applications that analyze vulnerabilities and spot false positives reported by tools such as Snyk, so teams could focus on the real flaws.",
        ],
        stack: ["Angular", "Spring Boot", "Python"],
      },
      {
        period: "Aug 2021 – Jun 2024",
        title: "Mid-level Front-end Developer",
        company: "Datavence",
        summary: [
          "I built management systems for more than five major Brazilian political parties, including the membership and withdrawal forms they used nationwide.",
          "I also worked on a national election monitoring platform and on a system that analyzed and predicted the 2022 election results in real time, as votes were counted.",
        ],
        stack: [
          "TypeScript",
          "Redux",
          "Material UI",
          "Tailwind CSS",
          "Sass",
          "PostgreSQL",
        ],
      },
      {
        period: "Jun 2020 – Jan 2024",
        title: "Contributor",
        company: "Dev Seridó",
        summary: [
          "Contributed front-end work to the community's web projects, building responsive pages in JavaScript.",
        ],
        stack: ["JavaScript", "Responsive web design", "Git", "GitHub"],
      },
      {
        period: "Apr 2019 – Aug 2021",
        title: "Junior Web Developer",
        company: "Lamp Soluções Inteligentes",
        summary: [
          "I joined as an intern and was promoted to junior developer. I delivered more than 10 corporate sites, online stores and web systems for local businesses. One of them, a ticketing system for vaquejada (Brazilian rodeo) entries, handled more than R$75,000 per event.",
        ],
        stack: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "WordPress"],
      },
    ],
    sideProjects: ["Side projects and experiments are on ", "."],
    about: {
      title: "About",
      bio: "I started in 2019 building sites for local businesses, moved on to systems used nationwide and to applied AI research, and today I design and build AI products. I live in Natal, Rio Grande do Norte.",
      education:
        "Bachelor's degree in Information Technology from UFRN, 2021 to 2025.",
    },
    stack: [
      {
        area: "In the browser",
        tools: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
      },
      {
        area: "On the server",
        tools: [
          "Python",
          "Django REST Framework",
          "FastAPI",
          "Spring Boot",
          "PostgreSQL",
        ],
      },
      {
        area: "With AI",
        tools: ["Claude", "DSPy", "Prompt engineering", "LLM pipelines"],
      },
    ],
    contact: {
      title: "Have a role or a project in mind? Let's talk.",
      linkedin: "Message me on LinkedIn",
      github: "GitHub profile",
    },
  },
  pt: {
    htmlLang: "pt-BR",
    pageTitle: "Deyvid William, product engineer",
    nav: {
      experience: "Experiência",
      about: "Sobre",
      contact: "Contato",
      main: "Principal",
    },
    languageLabel: "Idioma",
    hero: {
      lead: "Product engineer na Kaizen Mentoria, em Natal, Brasil.",
      body: "Desenvolvo produtos AI-native que reduzem custos e trabalho manual. Na Kaizen, ajudei a criar a área de TI do zero, e trabalho com web desde 2019, do React ao Python.",
      seeExperience: "Ver experiência",
      linkedin: "Perfil no LinkedIn",
      portraitAlt: "Retrato de Deyvid William",
      showPhoto: "Mostrar foto",
      showAvatar: "Mostrar avatar",
    },
    experienceTitle: "Experiência",
    experience: [
      {
        period: "mar 2026 – atual",
        title: "Product Engineer",
        company: "Kaizen Mentoria",
        summary: [
          "Concebo e desenvolvo produtos AI-native para as áreas comercial e pedagógica. Redesenhei o pipeline de análise de dados com LLMs, usando DSPy e roteamento entre modelos, e reduzi em cerca de 10 vezes o custo de cada análise, uma economia de mais de R$\u00a020 mil por mês para a empresa.",
          "Criei a análise de conversas comerciais: o sistema coleta mensagens de WhatsApp, transcreve áudios e avalia cada atendimento com IA, mostrando à liderança o desempenho do time e as objeções dos clientes.",
          "Também automatizei a classificação de leads. A espera, que tinha mediana de 11 horas, passou a ser imediata, com 96,6% de acerto nos leads classificados pelo motor durante a validação.",
        ],
        stack: ["Claude", "DSPy", "Python", "React"],
      },
      {
        period: "fev 2025 – mar 2026",
        title: "Desenvolvedor Full Stack Sênior",
        company: "Kaizen Mentoria",
        summary: [
          "Participei da criação da área de TI do zero. Mapeei os fluxos da empresa, defini tecnologias e arquitetura e atuei da implementação aos testes e à implantação das plataformas.",
          "Liderei o frontend da plataforma que centraliza turmas, aulas, rotinas e metas dos alunos, em React e TypeScript, dando a uma empresa sem sistemas próprios um só lugar para conduzir a operação.",
        ],
        stack: ["React", "TypeScript", "Django REST Framework"],
      },
      {
        period: "jun 2024 – set 2025",
        title: "Desenvolvedor Full Stack Pleno",
        company: "Instituto Metrópole Digital, UFRN",
        summary: [
          "Atuei como especialista convidado em projetos de pesquisa com uma multinacional de tecnologia. Integrei IA a aplicações web que analisam vulnerabilidades e identificam falsos positivos apontados por ferramentas como o Snyk, para que os times focassem nas falhas reais.",
        ],
        stack: ["Angular", "Spring Boot", "Python"],
      },
      {
        period: "ago 2021 – jun 2024",
        title: "Desenvolvedor Front-end Pleno",
        company: "Datavence",
        summary: [
          "Desenvolvi sistemas de gestão para mais de cinco grandes partidos políticos brasileiros, incluindo os formulários de filiação e desfiliação usados em todo o país.",
          "Também trabalhei em uma plataforma nacional de fiscalização eleitoral e em um sistema que analisava e previa, em tempo real, o resultado das eleições de 2022 durante a apuração dos votos.",
        ],
        stack: [
          "TypeScript",
          "Redux",
          "Material UI",
          "Tailwind CSS",
          "Sass",
          "PostgreSQL",
        ],
      },
      {
        period: "jun 2020 – jan 2024",
        title: "Colaborador",
        company: "Dev Seridó",
        summary: [
          "Contribuí com o front-end dos projetos web da comunidade, criando páginas responsivas em JavaScript.",
        ],
        stack: ["JavaScript", "Web design responsivo", "Git", "GitHub"],
      },
      {
        period: "abr 2019 – ago 2021",
        title: "Desenvolvedor Web Júnior",
        company: "Lamp Soluções Inteligentes",
        summary: [
          "Entrei como estagiário e fui promovido a desenvolvedor júnior. Entreguei mais de 10 sites corporativos, e-commerces e sistemas web para empresas da região. Um deles, de venda de senhas de vaquejada, movimentava mais de R$\u00a075 mil por evento.",
        ],
        stack: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "WordPress"],
      },
    ],
    sideProjects: ["Projetos pessoais e experimentos estão no ", "."],
    about: {
      title: "Sobre",
      bio: "Comecei em 2019 fazendo sites para empresas da região, passei por sistemas de alcance nacional e por pesquisa aplicada em IA, e hoje concebo e desenvolvo produtos com IA. Moro em Natal, Rio Grande do Norte.",
      education:
        "Bacharelado em Tecnologia da Informação pela UFRN, de 2021 a 2025.",
    },
    stack: [
      {
        area: "No navegador",
        tools: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
      },
      {
        area: "No servidor",
        tools: [
          "Python",
          "Django REST Framework",
          "FastAPI",
          "Spring Boot",
          "PostgreSQL",
        ],
      },
      {
        area: "Com IA",
        tools: ["Claude", "DSPy", "Engenharia de prompt", "Pipelines com LLMs"],
      },
    ],
    contact: {
      title: "Tem uma vaga ou um projeto em mente? Vamos conversar.",
      linkedin: "Fale comigo no LinkedIn",
      github: "Perfil no GitHub",
    },
  },
};

// Saved choice wins; otherwise Portuguese browsers get pt, everyone else en.
export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "pt") return saved;
  } catch {
    // storage blocked: fall through to the browser language
  }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {
    // storage blocked: the choice just lasts for this visit
  }
}
