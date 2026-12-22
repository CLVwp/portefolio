"use client";

import { useState } from "react";
import { CompanyLogo } from "@/components/company-logo";
import { useLang } from "@/components/lang-provider";
import { PixelMosaic } from "@/components/pixel-mosaic";

export interface Experience {
  name: string;
  role: { fr: string; en: string };
  period: string;
  duration?: { fr: string; en: string };
  desc: { fr: string; en: string };
  details: { fr: string; en: string };
  logo: "accenture" | "cea" | "microsoft" | "jeece" | "ece";
  span: string;
}

/**
 * Shared experience card: brand logo + period, role, short description,
 * and details that expand on click or keyboard activation.
 * Used on both the homepage and the about page.
 */
export function ExperienceCard({ exp }: { exp: Experience }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <button
      className="group flex h-full w-full flex-col p-6 text-left transition-colors duration-500 hover:bg-hover md:p-8"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
      type="button"
    >
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <CompanyLogo
          company={exp.logo}
          className="text-fg/80 transition-colors group-hover:text-fg"
        />
        <span className="font-mono text-xs tracking-wider text-fg-muted">
          {exp.period}
          {exp.duration ? ` · ${exp.duration[lang]}` : ""}
        </span>
      </div>
      <div className="mt-6">
        <h3 className="text-xl font-medium tracking-tight md:text-2xl">
          {exp.name}
        </h3>
        <p className="mt-1 font-mono text-xs text-violet-800">
          {exp.role[lang]}
        </p>
        <p className="mt-3 text-sm text-fg-muted">{exp.desc[lang]}</p>
      </div>
      <span className="mt-4 text-sm font-medium">
        {open ? "−" : "+"} {lang === "fr" ? "Détails" : "Details"}
      </span>
      <div
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="mt-4 whitespace-pre-line border-t border-hairline pt-4 text-sm leading-relaxed text-fg/60">
            {exp.details[lang]}
          </p>
        </div>
      </div>
      <PixelMosaic
        cell={4}
        className="mt-auto pt-6 opacity-0 transition-opacity duration-500 group-hover:opacity-70"
        cols={48}
        motion="wave"
        rows={2}
      />
    </button>
  );
}
