import type { Project } from "./types";

export const project: Project = {
  slug: "harness-lab",
  title: {
    fr: "Harness Lab",
    en: "Harness Lab",
  },
  tagline: {
    fr: "Un studio d’agents de code dans le terminal. Chaque session a son modèle, son historique et ses permissions. On peut déléguer une analyse à un sous-agent ou programmer une revue de code.",
    en: "A terminal studio for coding agents. Each session has its own model, history and permissions. Delegate an analysis to a subagent or schedule a recurring code review.",
  },
  year: "2026",
  stack: ["Rust", "ratatui", "crossterm", "OpenAI-compatible"],
  links: {
    source: "https://github.com/CLVwp/harness-lab",
  },
};
