import { useState } from "react";
import { useLang } from "@/components/lang-provider";
import { ParticlePreview } from "@/components/particle-preview";
import { project as harness } from "@/lib/projects/harness-lab";
import { project as particles } from "@/lib/projects/particule-simulation-4d";
import type { Project } from "@/lib/projects/types";
import { project as vllm } from "@/lib/projects/vllm-rocm-windows";

function Description({ project }: { project: Project }) {
  const { lang, t } = useLang();
  return (
    <div className="flex flex-1 flex-col p-6 lg:p-8">
      <p className="font-mono text-xs text-fg-muted">
        {project.stack?.join(" · ")}
      </p>
      <h3 className="mt-4 text-2xl font-medium tracking-tight lg:text-3xl">
        {project.title[lang]}
      </h3>
      <p className="mt-3 max-w-prose text-pretty leading-relaxed text-fg-muted">
        {project.tagline[lang]}
      </p>
      <div className="mt-auto flex flex-wrap gap-5 pt-6 text-sm font-medium">
        <a
          className="hover:underline"
          href={project.links?.source}
          target="_blank"
          rel="noreferrer"
        >
          {t.projects.source} ↗
        </a>
        {project === vllm && (
          <a
            className="hover:underline"
            href="https://github.com/ThePie88/vLLM-ROCm-Windows/issues/6"
            target="_blank"
            rel="noreferrer"
          >
            {t.home.benchmark} ↗
          </a>
        )}
      </div>
    </div>
  );
}

const commands = [
  {
    key: "F6",
    label: "Workflow",
    command: "/workflow run revue README.md",
    fr: [
      "Lire README.md selon les règles du projet",
      "Classer les problèmes par priorité",
    ],
    en: [
      "Review README.md against the project rules",
      "Rank issues by priority",
    ],
  },
  {
    key: "F8",
    label: "Bot",
    command: "/bot set quotidien revue cron 0 9 * * 1-5",
    fr: ["Revue planifiée du lundi au vendredi", "09:00 · Lecture seule"],
    en: ["Review scheduled Monday to Friday", "09:00 · Read-only"],
  },
  {
    key: "F12",
    label: "Subagent",
    command: "/subagent",
    fr: [
      "Déléguer la recherche des tests de reprise",
      "Recevoir le rapport dans la session parente",
    ],
    en: [
      "Delegate the search for session recovery tests",
      "Return the report to the parent session",
    ],
  },
] as const;

function HarnessPreview() {
  const { lang } = useLang();
  const [active, setActive] = useState<(typeof commands)[number]>(commands[0]);
  return (
    <div className="flex min-h-80 flex-col bg-[#10141a] font-mono text-xs leading-relaxed text-[#e2e8f0]">
      <div className="flex justify-between bg-[#171d25] px-4 py-3">
        <span className="text-[#6fddc1]">harness-lab</span>
        <span className="text-[#b1c0d2]">
          {lang === "fr" ? "Démo locale" : "Local demo"}
        </span>
      </div>
      <div className="grid grid-cols-3">
        {commands.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className="cursor-pointer py-2 hover:bg-[#1f2731] focus-visible:outline-white aria-pressed:bg-[#214142] aria-pressed:text-[#6fddc1]"
          >
            <span className="block text-[11px]">{c.key}</span>
            {c.key === "F12" && lang === "fr" ? "Sous-agent" : c.label}
          </button>
        ))}
      </div>
      <div
        aria-live="polite"
        className="flex flex-1 flex-col justify-center gap-4 p-4"
      >
        <p className="break-words bg-[#1f2731] p-3 text-[#6fddc1]">
          › {active.command}
          {active.key === "F12" &&
            (lang === "fr"
              ? " Repère les tests de reprise de session."
              : " Find session recovery tests.")}
        </p>
        <ol className="space-y-2">
          {active[lang].map((line, i) => (
            <li className="flex gap-3" key={line}>
              <span className="text-[#6fddc1]">{i === 0 ? "├─" : "└─"}</span>
              {line}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function FeaturedProjects() {
  const { lang } = useLang();
  return (
    <div className="grid border-t border-l border-hairline md:grid-cols-2">
      <article className="grid border-r border-b border-hairline md:col-span-2 md:grid-cols-[3fr_2fr]">
        <Description project={vllm} />
        <div className="flex flex-col justify-center bg-hover p-6 font-mono text-sm lg:p-8">
          <p>AMD Radeon RX 7800 XT</p>
          <p className="my-4 flex flex-wrap items-baseline gap-3">
            <strong className="font-sans text-6xl font-medium tracking-tight text-violet-800 lg:text-8xl">
              {lang === "fr" ? "81,9" : "81.9"}
            </strong>{" "}
            tokens/s
          </p>
          <p className="text-fg-muted">Qwen2.5-7B-GPTQ</p>
        </div>
      </article>
      <article className="flex min-w-0 flex-col border-r border-b border-hairline">
        <Description project={particles} />
        <ParticlePreview />
      </article>
      <article className="flex min-w-0 flex-col border-r border-b border-hairline">
        <Description project={harness} />
        <HarnessPreview />
      </article>
    </div>
  );
}
