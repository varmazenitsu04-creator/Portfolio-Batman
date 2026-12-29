"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { person, projects } from "@/lib/content";
import { Magnetic, Scramble } from "./primitives";

const CARD_LAYOUT = [
  { left: "6%", top: "4%", rotate: -9, depth: 1.0, delay: 0.85 },
  { left: "58%", top: "0%", rotate: 7, depth: 0.6, delay: 0.95 },
  { left: "26%", top: "42%", rotate: 4, depth: 1.4, delay: 1.05 },
  { left: "66%", top: "48%", rotate: -6, depth: 0.85, delay: 1.15 },
];

const ease = [0.16, 1, 0.3, 1] as const;

/** The scattered stage needs room to breathe — below `sm` the cards
 *  collapse into a tidy 2×2 grid instead of clipping off-canvas. */
function useStackedCards() {
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setStacked(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return stacked;
}

export function Hero() {
  const stacked = useStackedCards();
  const stageRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mx = useSpring(px, { stiffness: 110, damping: 22, mass: 0.6 });
  const my = useSpring(py, { stiffness: 110, damping: 22, mass: 0.6 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="top"
      className="relative z-10 overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        px.set((e.clientX / window.innerWidth - 0.5) * 2);
        py.set((e.clientY / window.innerHeight - 0.5) * 2);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <div className="shell relative">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-2/70 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="pulse-ring absolute inset-0 rounded-full" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-bone-dim">
              {person.availability}
            </span>
          </motion.div>

          <h1 className="mt-8 max-w-5xl">
            <motion.span
              initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.35, ease }}
              className="block text-5xl leading-[0.95] font-bold text-glow sm:text-6xl md:text-7xl lg:text-[5.5rem]"
            >
              <Scramble text={person.name} />
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.48, ease }}
              className="mt-2 block text-3xl leading-[1.05] font-normal text-bone-dim sm:text-4xl md:text-5xl lg:text-[3.6rem]"
            >
              crafting worlds you{" "}
              <span className="text-bone-dim italic">won&rsquo;t</span> want to
              leave
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.62, ease }}
            className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-bone-dim md:text-base"
          >
            {person.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72, ease }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Magnetic strength={0.3}>
              <a
                href={person.resume}
                download
                className="group inline-flex items-center gap-2.5 rounded-full bg-bone px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-500 hover:bg-ember"
              >
                Download Resume
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden
                  className="transition-transform duration-500 group-hover:translate-y-0.5"
                >
                  <path
                    d="M7 1v9m0 0L3.5 6.5M7 10l3.5-3.5M1.5 12.5h11"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </Magnetic>

            <Magnetic strength={0.3}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-ink-2/60 px-6 py-3.5 text-sm font-semibold text-bone backdrop-blur-md transition-colors duration-500 hover:border-ember/50 hover:bg-ember/10"
              >
                Contact Me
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
          </motion.div>
        </div>

        {/* Scattered project slabs — parallaxed against the pointer */}
        <motion.div
          ref={stageRef}
          style={{ y: stageY, opacity: stageOpacity }}
          className={
            stacked
              ? "preserve-3d mx-auto mt-12 grid w-full max-w-4xl grid-cols-2 gap-3"
              : "preserve-3d relative mx-auto mt-16 h-[400px] w-full max-w-4xl sm:h-[420px] md:mt-20 md:h-[460px]"
          }
        >
          {CARD_LAYOUT.map((slot, i) => {
            const project = projects[i];
            return (
              <HeroCard
                key={project.slug}
                slot={slot}
                stacked={stacked}
                mx={mx}
                my={my}
                title={project.title}
                kind={project.kind}
                engine={project.year}
                accent={project.accent}
                index={project.index}
                image={project.image}
                imageAlt={project.imageAlt}
              />
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-4 flex justify-center"
        >
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-ash">
            scroll
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function HeroCard({
  slot,
  stacked,
  mx,
  my,
  title,
  kind,
  engine,
  accent,
  index,
  image,
  imageAlt,
}: {
  slot: (typeof CARD_LAYOUT)[number];
  stacked: boolean;
  mx: ReturnType<typeof useSpring>;
  my: ReturnType<typeof useSpring>;
  title: string;
  kind: string;
  engine: string;
  accent: string;
  index: string;
  image?: string;
  imageAlt?: string;
}) {
  const tx = useTransform(mx, (v) => v * -26 * slot.depth);
  const ty = useTransform(my, (v) => v * -18 * slot.depth);
  const rx = useTransform(my, (v) => v * 7 * slot.depth);
  const ry = useTransform(mx, (v) => v * -9 * slot.depth);

  const rotate = stacked ? slot.rotate * 0.35 : slot.rotate;

  return (
    <motion.article
      initial={{ opacity: 0, y: 60, rotate: rotate * 2.2, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
      style={
        stacked
          ? undefined
          : { left: slot.left, top: slot.top, x: tx, y: ty }
      }
      whileHover={{ scale: 1.06, zIndex: 20 }}
      transition={{
        default: { duration: 1.2, delay: slot.delay, ease },
        scale: { type: "spring", stiffness: 220, damping: 24, mass: 0.7 },
        zIndex: { duration: 0 },
      }}
      className={
        stacked
          ? "w-full"
          : "absolute w-[46%] max-w-[300px] min-w-[168px]"
      }
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className="sweep-on-hover group relative overflow-hidden rounded-2xl border border-line bg-ink-2/80 p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.95)] backdrop-blur-sm transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-[0_28px_70px_-30px_rgba(0,0,0,0.95)] sm:p-5"
      >
        {image ? (
          <Image
            src={image}
            alt={imageAlt || `${title} cover`}
            fill
            sizes="(max-width: 639px) 45vw, 300px"
            className="object-cover"
          />
        ) : (
          <svg
            aria-hidden
            viewBox="0 0 300 160"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
          >
            <rect width="300" height="160" fill="#101016" />
            <g fill={accent} opacity=".35">
              <path d="M-20 112 70 70 125 88 36 133Z" />
              <path d="M80 75 158 35 206 51 128 92Z" />
              <path d="M166 42 245 9 310 26 227 61Z" />
            </g>
            <g fill="none" stroke={accent} strokeWidth="1.5" opacity=".7">
              <path d="m-20 112 90-42 55 18-89 45Z m100-37 78-40 48 16-78 41Z m86-33 79-33 65 17-83 35Z" />
            </g>
          </svg>
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20"
        />
        <div
          aria-hidden
          className="absolute -top-16 -right-10 h-32 w-32 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-80"
          style={{ background: accent }}
        />
        <div
          aria-hidden
          className="grid-blueprint absolute inset-0 opacity-[0.35]"
          style={{ backgroundSize: "22px 22px" }}
        />
        <div className="relative flex h-[110px] flex-col justify-between sm:h-[128px]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.6rem] tracking-[0.2em] text-bone">
              {index}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: accent }}
            />
          </div>
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone-dim">
              {engine} · {kind}
            </p>
            <h3 className="mt-1 font-display text-base font-semibold text-bone sm:text-lg">
              {title}
            </h3>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
