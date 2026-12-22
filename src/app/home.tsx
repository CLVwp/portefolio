"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ExperienceCard } from "@/components/experience-card";
import { FeaturedProjects } from "@/components/featured-projects";
import { useLang } from "@/components/lang-provider";
import { Nav } from "@/components/nav";
import { PixelMosaic } from "@/components/pixel-mosaic";
import { Reveal } from "@/components/reveal";
import { EXPERIENCES } from "@/lib/experiences";
import type { Post } from "@/lib/posts";

const EASE = [0.32, 0.72, 0, 1] as const;

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="font-mono text-xs tracking-[0.14em] text-fg-muted uppercase">
      {children}
    </span>
  );
}

function Cta({ label, href }: { label: string; href: string }) {
  return (
    <a
      className="group inline-flex max-w-full items-center gap-2 border border-fg/30 px-4 py-3 text-sm font-medium text-fg transition-colors hover:bg-fg hover:text-bg"
      href={href}
    >
      {label}
      <span className="transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}

export default function Home({
  posts,
}: {
  posts: Pick<Post, "slug" | "title" | "date" | "readTime">[];
}) {
  const { t, lang } = useLang();

  return (
    <div className="relative min-h-[100dvh] overflow-x-clip bg-bg text-fg">
      <Nav />

      <main>
        {/* ─── Hero ─── */}
        <section className="border-b border-hairline">
          <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col justify-center border-hairline px-6 py-9 md:border-r md:p-9 lg:p-14">
              <motion.div
                animate={{ y: 0, opacity: 1 }}
                initial={{ y: 24, opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <Eyebrow>{t.home.eyebrow}</Eyebrow>
              </motion.div>
              <motion.h1
                animate={{ y: 0, opacity: 1 }}
                className="mt-6 text-balance text-[clamp(2.4rem,5vw,3.55rem)] leading-[1.06] font-medium tracking-tight"
                initial={{ y: 48, opacity: 0 }}
                transition={{ delay: 0.1, duration: 0.9, ease: EASE }}
              >
                {t.home.title1}
                <br />
                <span className="text-fg/60">{t.home.title2}</span>
              </motion.h1>
              <motion.p
                animate={{ y: 0, opacity: 1 }}
                className="mt-6 max-w-md text-pretty leading-relaxed text-fg-muted"
                initial={{ y: 24, opacity: 0 }}
                transition={{ delay: 0.25, duration: 0.8, ease: EASE }}
              >
                {t.home.subtitle}
              </motion.p>
              <motion.div
                animate={{ y: 0, opacity: 1 }}
                className="mt-5"
                initial={{ y: 16, opacity: 0 }}
                transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
              >
                <p className="flex items-center gap-2 text-sm font-medium">
                  <span className="size-2 shrink-0 bg-emerald-700" />
                  {t.home.availability}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1">
                  <Cta href="#projects" label={t.home.cta} />
                  <a
                    className="py-3 text-sm font-medium underline underline-offset-4 hover:text-violet-800"
                    href="/cv.pdf"
                    download="Clement_Viellard_CV.pdf"
                  >
                    {t.about.cvCta} ↓
                  </a>
                </div>
              </motion.div>
            </div>
            <div className="hero-art relative flex items-center justify-center overflow-hidden md:py-12">
              <PixelMosaic
                cell={28}
                cols={12}
                words={[
                  { text: "EMBEDDED", col: 1, row: 3 },
                  { text: "AI / GPU", col: 7, row: 4 },
                  { text: "SOFTWARE", col: 3, row: 6 },
                ]}
                rows={10}
              />
            </div>
          </div>
        </section>

        <section id="projects" className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-6 py-10 md:p-9 lg:p-14">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
                {t.home.projectsTitle}
              </h2>
              <Link
                className="text-sm underline-offset-4 hover:underline"
                href="/projects"
              >
                {t.home.allProjects} →
              </Link>
            </div>
            <FeaturedProjects />
          </div>
        </section>

        {/* ─── Expériences - grille partagée avec /about ─── */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-6 py-10 md:p-9 lg:p-14">
            <Reveal>
              <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
                {t.home.workTitle}
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 border-t border-l border-hairline md:grid-cols-12">
              {EXPERIENCES.map((exp, i) => (
                <Reveal
                  className={`border-r border-b border-hairline ${exp.span}`}
                  delay={i * 0.06}
                  key={exp.name}
                >
                  <ExperienceCard exp={exp} />
                </Reveal>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-6 inline-block text-sm underline-offset-4 hover:underline"
            >
              {t.about.timelineEyebrow} &amp;{" "}
              {t.about.certEyebrow.toLowerCase()} →
            </Link>
          </div>
        </section>

        <section className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-6 py-10 md:p-9 lg:p-14">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
                {t.home.latest}
              </h2>
              <Link
                href="/blog"
                className="text-sm underline-offset-4 hover:underline"
              >
                {t.home.allPosts} →
              </Link>
            </div>
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="grid items-baseline gap-2 border-t border-hairline py-5 hover:bg-hover md:grid-cols-[10rem_1fr_auto]"
              >
                <time
                  dateTime={post.date}
                  className="font-mono text-xs text-fg-muted"
                >
                  {new Date(post.date).toLocaleDateString(lang, {
                    dateStyle: "medium",
                    timeZone: "UTC",
                  })}
                </time>
                <h3 className="text-xl font-medium tracking-tight">
                  {post.title[lang]}
                </h3>
                <span className="font-mono text-xs text-fg-muted">
                  {post.readTime} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ─── Contact ─── */}
        <section className="border-b border-hairline" id="contact">
          <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col items-start justify-center border-r border-hairline px-6 py-10 md:p-9 lg:p-14">
              <Reveal>
                <Eyebrow>{t.home.contactEyebrow}</Eyebrow>
                <h2 className="mt-4 max-w-md text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
                  {t.home.contactTitle}
                </h2>
                <div className="mt-12 flex flex-wrap gap-4">
                  <Cta
                    href="mailto:viellardclement@gmail.com"
                    label="viellardclement@gmail.com"
                  />
                  <a
                    className="group inline-flex items-center gap-3 border border-fg/20 px-6 py-3 text-sm font-medium text-fg transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-fg hover:text-bg"
                    href="https://www.linkedin.com/in/clement-viellard/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    LinkedIn
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                  <a
                    className="group inline-flex items-center gap-3 border border-fg/20 px-6 py-3 text-sm font-medium text-fg transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-fg hover:text-bg"
                    href="https://github.com/CLVwp"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    GitHub
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="relative flex items-center justify-center overflow-hidden p-8 md:p-16">
              <PixelMosaic
                cell={24}
                cols={12}
                words={[
                  { text: "GET IN TOUCH", col: 2, row: 4, style: "solid" },
                ]}
                rows={8}
              />
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl p-8 md:p-16">
          <PixelMosaic
            cell={20}
            className="opacity-60"
            cols={24}
            words={[
              { text: "CLM", col: 1, row: 3 },
              { text: "2026", col: 5, row: 3 },
            ]}
            rows={6}
          />
          <p className="mt-8 font-mono text-xs tracking-[0.14em] text-fg-muted uppercase">
            {t.home.footer}
          </p>
        </div>
      </footer>
    </div>
  );
}
