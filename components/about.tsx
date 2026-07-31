"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { about, person, stats, statusLines } from "@/lib/content";
import {
  Counter,
  Reveal,
  SectionHeading,
  Spotlight,
  staggerChild,
  staggerParent,
} from "./primitives";

export function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-28 py-24 md:py-36">
      <div className="shell">
        <SectionHeading eyebrow="About" lead="Who" tail="I am" />

        <div className="mt-16 grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* Left rail — portrait slot, live status, counters */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <Spotlight className="panel panel-hover p-5">
                <div className="group/portrait relative aspect-square overflow-hidden rounded-xl border border-line bg-ink-3">
                  <Image
                    src="/harshith-varma.png"
                    alt={`${person.name}, ${person.role}`}
                    fill
                    priority={false}
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="object-cover grayscale-[0.85] contrast-[1.05] brightness-[0.82] transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/portrait:scale-[1.03] group-hover/portrait:grayscale-0 group-hover/portrait:brightness-100"
                  />
                  {/* Tie the grey studio backdrop into the palette */}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-ember/12 mix-blend-overlay transition-opacity duration-700 group-hover/portrait:opacity-0"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-ink via-ink/25 to-transparent"
                  />
                  <div
                    aria-hidden
                    className="grid-blueprint absolute inset-0 opacity-25 mix-blend-soft-light"
                    style={{ backgroundSize: "28px 28px" }}
                  />
                  <div
                    aria-hidden
                    className="absolute top-3 left-3 h-4 w-4 border-t border-l border-ember/60"
                  />
                  <div
                    aria-hidden
                    className="absolute right-3 bottom-3 h-4 w-4 border-r border-b border-ember/60"
                  />
                  <span className="absolute top-3.5 right-3.5 flex h-1.5 w-1.5">
                    <span className="pulse-ring absolute inset-0 rounded-full" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-signal" />
                  </span>
                  <div className="absolute inset-x-4 bottom-3.5">
                    <p className="font-display text-base leading-tight font-semibold text-bone">
                      {person.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.58rem] tracking-[0.16em] text-ash uppercase">
                      {person.location}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-2.5">
                  {statusLines.map((line) => (
                    <div
                      key={line.key}
                      className="flex items-baseline justify-between gap-4 border-b border-line pb-2.5 last:border-0 last:pb-0"
                    >
                      <dt className="font-mono text-[0.62rem] tracking-[0.14em] text-ash uppercase">
                        {line.key}
                      </dt>
                      <dd className="text-right text-[0.8rem] text-bone-dim">
                        {line.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Spotlight>
            </Reveal>

            <motion.ul
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-2 gap-3"
            >
              {stats.map((stat) => (
                <motion.li
                  key={stat.label}
                  variants={staggerChild}
                  className="panel panel-hover group px-4 py-4 hover:-translate-y-0.5"
                >
                  <p className="font-display text-3xl font-bold text-bone transition-colors duration-500 group-hover:text-ember">
                    <Counter to={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 font-mono text-[0.6rem] tracking-[0.14em] text-ash uppercase">
                    {stat.label}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Right — the story */}
          <Reveal delay={0.1}>
            <Spotlight className="panel panel-hover flex h-full flex-col justify-between p-7 md:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-ember" />
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-ember uppercase">
                    {person.role}
                  </span>
                </div>

                <div className="mt-7 space-y-5">
                  {about.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "text-[1.05rem] leading-relaxed text-bone md:text-[1.15rem]"
                          : "text-[0.95rem] leading-relaxed text-bone-dim"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-9 border-t border-line pt-6">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-ash uppercase">
                  Focus areas
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {person.focus.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
