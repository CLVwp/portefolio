import type { Experience } from "@/components/experience-card";

/**
 * Single source of truth for work experiences, shared by the homepage
 * and the about page. Edit here once, both pages update.
 */
export const EXPERIENCES: Experience[] = [
  {
    name: "Accenture · Industry X / SC&E",
    role: {
      fr: "Firmware and Embedded Engineer Associate",
      en: "Firmware and Embedded Engineer Associate",
    },
    period: "2026",
    duration: { fr: "6 mois", en: "6 months" },
    desc: {
      fr: "J’ai intégré à un jumeau numérique industriel un simulateur temps réel piloté par des agents IA et un outil d’audit vidéo.",
      en: "I integrated an AI-controlled real-time simulator and a video audit tool into an industrial digital twin.",
    },
    details: {
      fr: "Réalisation d'un benchmark du marché IIoT (plateformes industrielles majeures, tendances technologiques, positionnement) et d'une étude de marché sur l'IA appliquée à l'IoT et l'IIoT : IA, IA générative et cas d'usage de l'IA agentique en environnement industriel.\n\nContribution à des preuves de concept pour de grands clients industriels (constructeur automobile majeur, motoriste aéronautique) : jumeaux numériques temps réel, supervision multi-sites et agents IA.\n\nPrototypes intégrés à la plateforme de jumeau numérique de l'équipe : simulateur temps réel piloté par agents LLM (interaction, contrôle, création), outil d'audit vidéo (STT local avec Silero, agents d'ontologie ; LLM servis côté serveur via Google Vertex, modèles Anthropic), chaîne de livraison pilotée par agents (Claude Code).",
      en: "Ran an IIoT market benchmark (leading industrial platforms, technology trends, market positioning) and a market study on AI applied to IoT and IIoT: AI, Generative AI and Agentic AI use cases across industrial environments.\n\nContributed to Proofs of Concept for major industrial clients (a major automotive manufacturer, an aerospace engine maker): real-time digital twins, multi-site supervision and AI agents.\n\nPrototypes built on the team's digital-twin platform: a real-time simulator driven by LLM agents (interaction, control, creation), a video audit tool (local STT with Silero, ontology agents; LLMs served server-side via Google Vertex, Anthropic models), and an agent-driven delivery pipeline (Claude Code).",
    },
    logo: "accenture",
    span: "md:col-span-7",
  },
  {
    name: "JEECE · Head of IS & DPO",
    role: {
      fr: "Head of Information Systems & Data Protection Officer",
      en: "Head of Information Systems & Data Protection Officer",
    },
    period: "2025–2026",
    desc: {
      fr: "J’ai dirigé une équipe de trois personnes, refondu l’infrastructure et développé un ERP et un CRM internes.",
      en: "I led a team of three, rebuilt the IT infrastructure and developed in-house ERP and CRM software.",
    },
    details: {
      fr: "Direction d'une équipe de 3 et supervision des projets de développement logiciel internes ainsi que des offres de services digitales pour les clients. Gestion de la stratégie du système d'information, de la conformité RGPD et de la livraison des projets en méthodes Agile.\n\nRefonte de l'infrastructure IT : mise en place de serveurs, pipeline de développement et de déploiement (VPS, GitHub, déploiement continu), gestion du DNS, et développement d'un ERP & CRM interne.",
      en: "Led a team of 3 and oversaw internal software development projects as well as client-facing digital service offerings. Managed information systems strategy, data protection compliance, and project delivery using Agile methods.\n\nRebuilt the IT infrastructure: server setup, development and deployment pipeline (VPS, GitHub, CI/CD), DNS management, and development of an in-house ERP & CRM.",
    },
    logo: "jeece",
    span: "md:col-span-5",
  },
  {
    name: "Immersion cybersécurité · CEA",
    role: {
      fr: "Stage, Direction de la sûreté nucléaire",
      en: "Internship, Nuclear Security and Safety Directorate",
    },
    period: "2024",
    duration: { fr: "2 mois", en: "2 months" },
    desc: {
      fr: "Deux mois à la direction de la sûreté nucléaire, dont sept jours dans l’équipe cybersécurité S3i.",
      en: "Two months at the Nuclear Security and Safety Directorate, including seven days with the S3i cybersecurity team.",
    },
    details: {
      fr: "Immersion de 7 jours dans l'équipe S3i cybersécurité : rédaction de rapports d'incidents, exposition au pentesting, gestion de crise. Le reste du temps partagé entre sécurité physique, sécurité économique et renseignement.",
      en: "7-day immersion in the S3i cybersecurity team: incident report writing, penetration testing exposure, crisis management. Remaining time split across physical security, economic security and intelligence.",
    },
    logo: "cea",
    span: "md:col-span-5",
  },
  {
    name: "Discovery Program · Microsoft",
    role: {
      fr: "Stage, Programme découverte (Commercial Executive)",
      en: "Internship, Discovery Program (Commercial Executive)",
    },
    period: "2019",
    duration: { fr: "2 mois", en: "2 months" },
    desc: {
      fr: "Contribution à un projet de groupe concevant et pitchant un concept produit tech.",
      en: "Contributed to a group project designing and pitching a tech product concept.",
    },
    details: {
      fr: "Stage de découverte chez Microsoft France (Issy-les-Moulineaux) : contribution à un projet de groupe consistant à concevoir et pitcher un concept de produit tech en une semaine, dans la filière Commercial Executive.",
      en: "Discovery internship at Microsoft France (Issy-les-Moulineaux): contributed to a group project designing and pitching a tech product concept within one week, Commercial Executive track.",
    },
    logo: "microsoft",
    span: "md:col-span-7",
  },
];
