export type Lang = "en" | "pt";

type Role = {
  period: string;
  title: string;
  company: string;
  summary?: string;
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
  // Source: LinkedIn profile. Newest first.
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
      body: "I've been building for the web since 2019, across the whole stack: React and TypeScript in the browser, Python behind it, and LLM-powered workflows to ship faster.",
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
        summary:
          "Prompt engineering applied to software development, with intensive use of models such as Claude to speed up delivery and raise code quality.",
        stack: ["Claude", "React", "Python"],
      },
      {
        period: "Feb 2025 – Apr 2026",
        title: "Senior Full Stack Developer",
        company: "Kaizen Mentoria",
        stack: ["React", "TypeScript", "Django REST Framework"],
      },
      {
        period: "Jun 2024 – Sep 2025",
        title: "Full Stack Developer",
        company: "Instituto Metrópole Digital, UFRN",
        summary: "Research focused on developing AI-based systems.",
        stack: ["Spring Boot", "Python"],
      },
      {
        period: "Aug 2021 – Jun 2024",
        title: "Mid-level Front-end Developer",
        company: "Datavence",
        summary:
          "Built responsive web interfaces from Figma designs in TypeScript, with Material UI and Tailwind CSS for the UI and Redux for state. Worked in a Scrum team, planning in Jira and Trello and versioning on GitLab.",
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
        summary:
          "Contributed front-end work to the community's web projects, building responsive pages in JavaScript and collaborating through Git and GitHub.",
        stack: ["JavaScript", "Responsive web design", "Git", "GitHub"],
      },
      {
        period: "Apr 2019 – Aug 2021",
        title: "Web Developer",
        company: "Lamp Soluções Inteligentes",
        summary:
          "Full-stack web work, from simple sites to larger projects, in plain PHP, Laravel and WordPress.",
        stack: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "WordPress"],
      },
    ],
    sideProjects: ["Side projects and experiments are on ", "."],
    about: {
      title: "About",
      bio: "I started as a web developer in 2019 and moved through front-end, full-stack and research roles before becoming a product engineer. I live in Natal, Rio Grande do Norte.",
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
        tools: ["Claude", "Prompt engineering", "LLM-powered workflows"],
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
      body: "Desenvolvo para a web desde 2019, em toda a stack: React e TypeScript no navegador, Python no servidor e fluxos de trabalho com LLMs para entregar mais rápido.",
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
        summary:
          "Engenharia de prompt aplicada ao desenvolvimento de software, com uso intensivo de modelos como o Claude para acelerar entregas e elevar a qualidade do código.",
        stack: ["Claude", "React", "Python"],
      },
      {
        period: "fev 2025 – abr 2026",
        title: "Desenvolvedor Full Stack Sênior",
        company: "Kaizen Mentoria",
        stack: ["React", "TypeScript", "Django REST Framework"],
      },
      {
        period: "jun 2024 – set 2025",
        title: "Desenvolvedor Full Stack",
        company: "Instituto Metrópole Digital, UFRN",
        summary:
          "Pesquisa focada no desenvolvimento de sistemas baseados em IA.",
        stack: ["Spring Boot", "Python"],
      },
      {
        period: "ago 2021 – jun 2024",
        title: "Desenvolvedor Front-end Pleno",
        company: "Datavence",
        summary:
          "Desenvolvi interfaces web responsivas a partir de layouts no Figma, em TypeScript, com Material UI e Tailwind CSS na interface e Redux no estado. Trabalhei em time Scrum, com planejamento no Jira e no Trello e versionamento no GitLab.",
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
        summary:
          "Contribuí com o front-end dos projetos web da comunidade, criando páginas responsivas em JavaScript e colaborando via Git e GitHub.",
        stack: ["JavaScript", "Web design responsivo", "Git", "GitHub"],
      },
      {
        period: "abr 2019 – ago 2021",
        title: "Desenvolvedor Web",
        company: "Lamp Soluções Inteligentes",
        summary:
          "Desenvolvimento web full-stack, de sites simples a projetos maiores, com PHP puro, Laravel e WordPress.",
        stack: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "WordPress"],
      },
    ],
    sideProjects: ["Projetos pessoais e experimentos estão no ", "."],
    about: {
      title: "Sobre",
      bio: "Comecei como desenvolvedor web em 2019 e passei por front-end, full-stack e pesquisa até chegar a product engineer. Moro em Natal, Rio Grande do Norte.",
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
        tools: ["Claude", "Engenharia de prompt", "Fluxos com LLMs"],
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
