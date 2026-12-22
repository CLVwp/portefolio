export type Lang = "fr" | "en";

export const dict = {
  fr: {
    // Nav
    nav: {
      home: "Accueil",
      about: "À propos",
      projects: "Projets",
      blog: "Blog",
      contact: "Contact",
      menu: "Menu",
      close: "Fermer",
      footer: "Disponible pour un stage · 2027",
    },
    // Home
    home: {
      eyebrow: "Systèmes embarqués & IA · Paris",
      title1: "Clément Viellard.",
      title2: "Du silicium au produit.",
      subtitle:
        "Étudiant ingénieur à ECE Paris, je développe des systèmes embarqués, j’optimise l’inférence sur GPU et je crée des outils pour les développeurs.",
      availability: "Stage de 6 mois à partir de janvier 2027",
      cta: "Explorer mes projets",
      allProjects: "Tous les projets",
      latest: "Derniers articles",
      allPosts: "Tous les articles",
      benchmark: "Voir le test",
      particleLabel: "Gravité",
      workEyebrow: "Expériences",
      workTitle: "Mon parcours",
      projectsEyebrow: "Projets",
      projectsTitle: "Projets choisis",
      contactEyebrow: "Contact",
      contactTitle: "Un projet à construire ?",
      footer: "© 2026 · Construit avec Next.js, Motion & Bklit",
    },
    // About
    about: {
      eyebrow: "À propos",
      title1: "Ingénieur par formation,",
      title2: "curieux par obsession.",
      subtitle:
        "Je m'appelle Clément Viellard. Étudiant ingénieur à ECE Paris, spécialisé en systèmes embarqués (aéronautique & espace).\nCe qui me motive : comprendre comment les systèmes tiennent debout, du microprocesseur au produit, puis les rendre agréables à utiliser.",
      timelineEyebrow: "Parcours académique",
      certEyebrow: "Certifications",
      seeMore: "Voir plus",
      seeLess: "Voir moins",
      subjectsEyebrow: "Matières & compétences",
      projectsEyebrow: "Expériences & projets",
      cvEyebrow: "CV & réseaux",
      cvTitle: "Le parcours complet, en un PDF.",
      cvCta: "Télécharger le CV",
      linkedin: "LinkedIn",
    },
    // Blog
    blog: {
      eyebrow: "Blog",
      title1: "Notes, analyses",
      title2: "& projets perso.",
      subtitle:
        "Ce que j'apprends, ce qui casse, et ce que j'en déduis. Publié quand ça mérite de l'être.",
      readMore: "Lire l'article",
      next: "À lire ensuite",
      back: "← Tous les articles",
      readTime: "de lecture",
      tags: {
        "Projet perso": "Projet perso",
        Analyse: "Analyse",
        Notebook: "Notebook",
      } as Record<string, string>,
    },
    // Projects
    projects: {
      eyebrow: "Projets",
      title1: "Ce que j'ai",
      title2: "livré.",
      subtitle:
        "Projets perso, prototypes et outils qui tournent. Quand il y a un article de blog, il raconte comment c'est fait.",
      demo: "Démo live",
      source: "Code source",
      article: "Lire l'article",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      blog: "Blog",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
      footer: "Available for an internship · 2027",
    },
    home: {
      eyebrow: "Embedded systems & AI · Paris",
      title1: "Clément Viellard.",
      title2: "From silicon to product.",
      subtitle:
        "I study engineering at ECE Paris, build embedded systems, optimize GPU inference and create developer tools.",
      availability: "Available for a 6-month internship from January 2027",
      cta: "Explore my projects",
      allProjects: "All projects",
      latest: "Latest articles",
      allPosts: "All articles",
      benchmark: "View benchmark",
      particleLabel: "Gravity",
      workEyebrow: "Experience",
      workTitle: "My experience",
      projectsEyebrow: "Projects",
      projectsTitle: "Selected projects",
      contactEyebrow: "Contact",
      contactTitle: "Something worth building?",
      footer: "© 2026 · Built with Next.js, Motion & Bklit",
    },
    about: {
      eyebrow: "About",
      title1: "Engineer by training,",
      title2: "curious by obsession.",
      subtitle:
        "I'm Clément Viellard. Engineering student at ECE Paris, specialized in embedded systems (aeronautics & space).\nWhat drives me: understanding how systems hold together, from the microprocessor to the product, then making them pleasant to use.",
      timelineEyebrow: "Academic journey",
      certEyebrow: "Certifications",
      seeMore: "See more",
      seeLess: "See less",
      subjectsEyebrow: "Subjects & skills",
      projectsEyebrow: "Experience & projects",
      cvEyebrow: "CV & networks",
      cvTitle: "The full journey, in one PDF.",
      cvCta: "Download CV",
      linkedin: "LinkedIn",
    },
    blog: {
      eyebrow: "Blog",
      title1: "Notes, analyses",
      title2: "& personal projects.",
      subtitle:
        "What I learn, what breaks, and what I conclude. Published when it deserves to be.",
      readMore: "Read article",
      next: "Read next",
      back: "← All articles",
      readTime: "read",
      tags: {
        "Projet perso": "Personal project",
        Analyse: "Analysis",
        Notebook: "Notebook",
      } as Record<string, string>,
    },
    projects: {
      eyebrow: "Projects",
      title1: "What I've",
      title2: "shipped.",
      subtitle:
        "Personal projects, prototypes and tools that run. When there's a blog post, it tells the story of how it's built.",
      demo: "Live demo",
      source: "Source code",
      article: "Read the article",
    },
  },
} as const;

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export type Dict = DeepString<typeof dict.fr>;
