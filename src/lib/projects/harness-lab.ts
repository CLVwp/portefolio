import type { Project } from "./types";

export const project: Project = {
  slug: "harness-lab",
  title: {
    fr: "harness-lab : un harness d'agent de code en Rust",
    en: "harness-lab: a coding agent harness in Rust",
  },
  tagline: {
    fr: "Un harness d'agent de code en Rust, pensé comme un laboratoire : boucle d'agent, outils, permissions, gestion du contexte et sessions, avec une TUI ratatui multi-onglets (sous-agents, workflows, bots planifiés, espaces de travail par projet).",
    en: "A coding agent harness in Rust, built as a learning lab: agent loop, tools, permissions, context management and sessions, with a multi-tab ratatui TUI (sub-agents, workflows, scheduled bots, project-scoped workspaces).",
  },
  year: "2026",
  stack: ["Rust", "ratatui", "crossterm", "OpenAI-compatible"],
  links: {
    source: "https://github.com/CLVwp/harness-lab",
  },
};
