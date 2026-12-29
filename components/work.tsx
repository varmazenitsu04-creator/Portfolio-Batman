"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { projects, type Project } from "@/lib/content";
import { Reveal, SectionHeading, Spotlight } from "./primitives";

const ease = [0.16, 1, 0.3, 1] as const;

export function Work() {
  const [open, setOpen] = useState<string | null>(projects[0]?.slug ?? null);

  return (
    <section id="work" className="relative z-10 scroll-mt-28 py-24 md:py-36">
      <div className="shell">
        <SectionHeading eyebrow="Selected work" lead="Featured" tail="projects" />

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-lg text-center text-[0.9rem] leading-relaxed text-bone-dim">
            Selected games and prototypes spanning physics puzzles, tower
            defense, parkour, and 2D platforming.
          </p>
        </Reveal>

        <ul className="mt-14 flex flex-col gap-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={0.05 * i} as="li">
              <ProjectRow
                project={project}
                isOpen={open === project.slug}
                onToggle={() =>
                  setOpen((cur) => (cur === project.slug ? null : project.slug))
                }
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  isOpen,
  onToggle,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const rgb = hexToRgb(project.accent);

  return (
    <Spotlight
      color={rgb}
      className="panel project-hover sweep-on-hover group hover:border-line-strong"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`panel-${project.slug}`}
        className="flex w-full items-center gap-5 p-4 text-left md:gap-7 md:p-6"
      >
        {/* Thumb slot */}
        <div className="relative hidden h-[86px] w-[130px] shrink-0 overflow-hidden rounded-xl border border-line bg-ink-3 sm:block">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt || ""}
              fill
              sizes="130px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transform-none"
            />
          ) : (
          <>
          <div
            aria-hidden
            className="grid-blueprint absolute inset-0 opacity-50"
            style={{ backgroundSize: "18px 18px" }}
          />
          <div
            aria-hidden
            className="absolute -inset-6 opacity-30 blur-2xl transition-opacity duration-700 group-hover:opacity-70"
            style={{ background: project.accent }}
          />
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[0.55rem] tracking-[0.16em] text-ash uppercase">
            screenshot
          </span>
          </>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.66rem] tracking-[0.2em] text-ash">
              {project.index}
            </span>
            <span
              className="h-px w-5 transition-all duration-700 group-hover:w-10"
              style={{ background: project.accent }}
            />
            <span className="font-mono text-[0.6rem] tracking-[0.16em] text-ash uppercase">
              {project.year} · {project.kind}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-semibold transition-colors duration-500 md:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-2 max-w-2xl text-[0.86rem] leading-relaxed text-bone-dim md:text-[0.9rem]">
            {project.description}
          </p>

          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-line-strong"
          style={{
            transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
            color: isOpen ? project.accent : undefined,
          }}
          aria-hidden
        >
          <svg width="15" height="15" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 7h11m0 0L8 3m4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`panel-${project.slug}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="overflow-hidden"
          >
            <div className="border-t border-line px-4 py-5 md:px-6 md:py-6">
              {project.image && (
                <div className="relative mb-6 aspect-video w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-ink-3">
                  <Image
                    src={project.image}
                    alt={project.imageAlt || `${project.title} cover`}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-contain"
                  />
                </div>
              )}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="font-mono text-[0.6rem] tracking-[0.2em] text-ash uppercase">
                    What I built
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((highlight, i) => (
                      <motion.li
                        key={highlight}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + i * 0.07, duration: 0.5 }}
                        className="flex items-start gap-3 text-[0.86rem] text-bone-dim"
                      >
                        <span
                          className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full"
                          style={{ background: project.accent }}
                        />
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <dl className="space-y-0">
                  {[
                    ...(project.role ? [{ k: "Role", v: project.role }] : []),
                    { k: "Engine", v: project.year },
                    { k: "Genre", v: project.kind },
                    { k: "Stack", v: project.tech.join(" · ") },
                    ...(project.status ? [{ k: "Status", v: project.status }] : []),
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-0"
                    >
                      <dt className="font-mono text-[0.6rem] tracking-[0.16em] text-ash uppercase">
                        {row.k}
                      </dt>
                      <dd className="text-right text-[0.82rem] text-bone-dim">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink-2/60 px-5 py-2.5 text-sm text-bone transition-colors hover:border-ember/50 hover:bg-ember/10"
                >
                  {project.year === "Roblox Studio" ? "Play on Roblox" : "Play on itch.io"} <span aria-hidden>↗</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Spotlight>
  );
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
