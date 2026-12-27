"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { person } from "@/lib/content";
import { Magnetic, Reveal, Spotlight } from "./primitives";

const channels = [
  {
    label: "Email",
    value: person.email,
    href: `mailto:${person.email}`,
    external: false,
  },
  {
    label: "Phone",
    value: person.phone,
    href: `tel:${person.phoneHref}`,
    external: false,
  },
  {
    label: "GitHub",
    value: "varmazenitsu04-creator",
    href: person.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "harshith-varma",
    href: person.linkedin,
    external: true,
  },
  {
    label: "itch.io",
    value: "harshith-varma",
    href: person.itch,
    external: true,
  },
  {
    label: "Discord",
    value: "Discord profile",
    href: person.discord,
    external: true,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 scroll-mt-28 pt-12 pb-24 md:pb-32">
      <div className="shell">
        <Reveal>
          <Spotlight className="panel relative overflow-hidden rounded-[2rem] px-6 py-16 text-center md:px-16 md:py-24">
            <div
              aria-hidden
              className="grid-blueprint absolute inset-0 opacity-[0.45] mask-fade-y"
            />
            <div
              aria-hidden
              className="absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(233,196,106,0.20),transparent)] blur-3xl"
            />

            <div className="relative">
              <span className="eyebrow">Contact</span>

              <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
                <span className="title-lead">Let&rsquo;s build something</span>
                <br />
                <span className="title-tail">worth playing.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-lg text-[0.95rem] leading-relaxed text-bone-dim">
                {person.careerGoal} Open to studio roles, collaborations, and
                game jams — based in {person.location}.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <Magnetic strength={0.3}>
                  <a
                    href={`mailto:${person.email}`}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-bone px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-500 hover:bg-ember"
                  >
                    Email me
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden
                      className="transition-transform duration-500 group-hover:translate-x-1"
                    >
                      <path
                        d="M1 7h11m0 0L8 3m4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-ink-2/60 px-6 py-3.5 text-sm font-semibold text-bone backdrop-blur-md transition-colors duration-500 hover:border-ember/50 hover:bg-ember/10"
                >
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {copied ? "Copied to clipboard" : "Copy email address"}
                  </motion.span>
                </button>

                <Magnetic strength={0.3}>
                  <a
                    href={person.resume}
                    download
                    className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-ink-2/60 px-6 py-3.5 text-sm font-semibold text-bone backdrop-blur-md transition-colors duration-500 hover:border-ember/50 hover:bg-ember/10"
                  >
                    Resume
                  </a>
                </Magnetic>
              </div>

              <ul className="mx-auto mt-14 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 bg-ink-2 px-5 py-5 text-left transition-colors duration-500 hover:bg-ink-3"
                    >
                      <span className="min-w-0">
                        <span className="block font-mono text-[0.6rem] tracking-[0.2em] text-ash uppercase">
                          {channel.label}
                        </span>
                        <span className="mt-1 block truncate text-[0.88rem] text-bone-dim transition-colors duration-500 group-hover:text-bone">
                          {channel.value}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="text-ash transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ember"
                      >
                        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                          <path
                            d="M3.5 10.5 10.5 3.5M10.5 3.5H5m5.5 0V9"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
