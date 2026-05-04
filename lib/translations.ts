export const translations = {
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      greeting: "// Hello, I'm",
      tagline: "Building things I'd actually want to use",
      description:
        "I build things end-to-end and actually care about how they feel to use. The projects below say the rest.",
      seeWork: "see my work",
      getInTouch: "get in touch",
    },
    projects: {
      label: "// Selected work",
      title: "Projects",
      items: [
        {
          description:
            "Full-stack financial management app for small businesses. Covers authentication, expense tracking, budget management and interactive dashboards with charts and data export.",
        },
        {
          description:
            "A landing page built for an ice cream shop, focused on visual appeal and smooth user experience. A fun exercise in turning a simple product into an inviting digital space.",
        },
        {
          description:
            "A landing page for a diving blog, designed to capture the calm and depth of the underwater world. Clean layout, strong typography, and an atmosphere that pulls you in.",
        },
        {
          description:
            "A landing page for a fictional bakery — warm tones, cozy feel, and a layout that makes you almost smell the bread. A project about translating a physical experience into a digital one.",
        },
      ],
    },
    experience: {
      label: "// Where I've worked",
      title: "Experience",
      items: [
        {
          role: "Pleno Full-Stack Developer",
          period: "2024 — Present",
          description: [
            "Building and maintaining a scalable enterprise system with Angular and Node.js, delivering high performance and reliable feature releases",
            "Designing and developing new modules end-to-end, from backend logic to frontend experience",
            "Resolving critical bugs and performance bottlenecks, directly improving user experience and code quality",
            "Setting up and maintaining CI/CD pipelines with Azure DevOps, automating builds, tests, and deployments",
            "Applying Clean Code principles and Design Patterns to ensure a maintainable and well-structured codebase",
            "Collaborating in an Agile/Scrum environment, participating in sprint planning, daily stand-ups, retrospectives, and code reviews",
          ],
        },
        {
          role: "IT Intern",
          period: "2022 — 2024",
          description: [
            "Led the development of an internal CRM from scratch using TypeScript, Angular, and Firebase, covering authentication, real-time data storage, and cloud hosting",
            "Designed and built internal tools that automated repetitive processes, reducing manual work across the team",
            "Managed version control for all software and systems used by the company",
            "Provided IT support for the entire department, handling maintenance, security, and equipment updates",
          ],
        },
      ],
    },
    skills: {
      label: "// What I work with",
      title: "Skills",
      categories: ["Frontend", "Backend", "Database", "Tools"],
    },
    contact: {
      label: "// Let's connect",
      title: "Get in Touch",
      description:
        "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
    },
    footer: {
      crafted: "Crafted with",
      curiosity: "curiosity",
      and: "& code",
    },
  },
  pt: {
    nav: {
      projects: "Projetos",
      experience: "Experiência",
      skills: "Habilidades",
      contact: "Contato",
    },
    hero: {
      greeting: "// Olá, eu sou",
      tagline: "Construindo coisas que eu mesma usaria",
      description:
        "Construo projetos do início ao fim e me preocupo com a experiência de uso. Os projetos abaixo falam por si.",
      seeWork: "ver meu trabalho",
      getInTouch: "entrar em contato",
    },
    projects: {
      label: "// Trabalhos selecionados",
      title: "Projetos",
      items: [
        {
          description:
            "Aplicação full-stack de gestão financeira para pequenas empresas. Cobre autenticação, controle de despesas, gerenciamento de orçamentos e dashboards interativos com gráficos e exportação de dados.",
        },
        {
          description:
            "Uma landing page criada para uma sorveteria, focada em apelo visual e experiência fluida. Um exercício divertido de transformar um produto simples em um espaço digital convidativo.",
        },
        {
          description:
            "Uma landing page para um blog de mergulho, projetada para capturar a calma e a profundidade do mundo subaquático. Layout limpo, tipografia forte e uma atmosfera que te puxa para dentro.",
        },
        {
          description:
            "Uma landing page para uma padaria fictícia — tons quentes, clima acolhedor e um layout que quase te faz sentir o cheiro do pão. Um projeto sobre traduzir uma experiência física para o digital.",
        },
      ],
    },
    experience: {
      label: "// Onde já trabalhei",
      title: "Experiência",
      items: [
        {
          role: "Desenvolvedora Full-Stack Pleno",
          period: "2024 — Presente",
          description: [
            "Construção e manutenção de um sistema empresarial escalável com Angular e Node.js, entregando alta performance e lançamentos confiáveis",
            "Desenvolvimento de novos módulos do início ao fim, da lógica de backend à experiência de frontend",
            "Resolução de bugs críticos e gargalos de performance, melhorando diretamente a experiência do usuário e a qualidade do código",
            "Configuração e manutenção de pipelines de CI/CD com Azure DevOps, automatizando builds, testes e deploys",
            "Aplicação de princípios de Clean Code e Design Patterns para garantir uma base de código sustentável e bem estruturada",
            "Colaboração em ambiente Agile/Scrum, participando de planejamento de sprint, daily stand-ups, retrospectivas e code reviews",
          ],
        },
        {
          role: "Estagiária de TI",
          period: "2022 — 2024",
          description: [
            "Liderança do desenvolvimento de um CRM interno do zero com TypeScript, Angular e Firebase, cobrindo autenticação, armazenamento em tempo real e hospedagem na nuvem",
            "Criação de ferramentas internas que automatizaram processos repetitivos, reduzindo o trabalho manual da equipe",
            "Gerenciamento de controle de versão de todos os softwares e sistemas utilizados pela empresa",
            "Suporte de TI para todo o departamento, incluindo manutenção, segurança e atualização de equipamentos",
          ],
        },
      ],
    },
    skills: {
      label: "// Com o que trabalho",
      title: "Habilidades",
      categories: ["Frontend", "Backend", "Banco de Dados", "Ferramentas"],
    },
    contact: {
      label: "// Vamos nos conectar",
      title: "Entre em Contato",
      description:
        "Estou sempre aberta a conversar sobre novos projetos, ideias criativas ou oportunidades de fazer parte da sua visão.",
    },
    footer: {
      crafted: "Feito com",
      curiosity: "curiosidade",
      and: "& código",
    },
  },
};

export type Lang = keyof typeof translations;
