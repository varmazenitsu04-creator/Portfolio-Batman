"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

/* ── Reveal ─────────────────────────────────────────────────
   Scroll-triggered entrance. One orchestrated motion, not a
   twitch: 24px rise + blur burn-off on an expo ease.        */

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Tag>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ── Section heading ─────────────────────────────────────────
   Two-tone: heavy lead word, hairline tail. Eyebrow above.  */

export function SectionHeading({
  eyebrow,
  lead,
  tail,
  align = "center",
}: {
  eyebrow: string;
  lead: string;
  tail: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={
        align === "center"
          ? "flex flex-col items-center text-center"
          : "flex flex-col items-start text-left"
      }
    >
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 text-4xl sm:text-5xl md:text-6xl">
          <span className="title-lead">{lead}</span>{" "}
          <span className="title-tail">{tail}</span>
        </h2>
      </Reveal>
    </div>
  );
}

/* ── Counter ────────────────────────────────────────────────
   Counts up once, on entry.                                 */

export function Counter({
  to,
  suffix = "",
  duration = 1.6,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/* ── Magnetic ───────────────────────────────────────────────
   Element leans toward the cursor. Subtle — 0.22 pull.      */

export function Magnetic({
  children,
  strength = 0.22,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── Spotlight card ─────────────────────────────────────────
   Cursor-tracked radial highlight bleeding through the card. */

export function Spotlight({
  children,
  className = "",
  color = "233, 196, 106",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  color?: string;
} & Omit<ComponentPropsWithoutRef<"div">, "color">) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [active, setActive] = useState(false);

  return (
    <div
      ref={ref}
      className={`group/spot relative overflow-hidden ${className}`}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      {...rest}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(340px circle at ${pos.x}px ${pos.y}px, rgba(${color}, 0.10), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ── Scroll progress ────────────────────────────────────────  */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-linear-to-r from-ember/0 via-ember to-ember/0"
    />
  );
}

/* ── Atmosphere ─────────────────────────────────────────────
   Grain + drifting ember glows + blueprint grid. Fixed layer,
   parallaxed slightly against page scroll.                  */

export function Atmosphere() {
  const { scrollYProgress } = useScroll();
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <>
      <div aria-hidden className="grain" />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="grid-blueprint absolute inset-0 opacity-40 mask-fade-y" />
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-[20vh] left-1/2 h-[70vh] w-[80vw] -translate-x-1/2 rounded-full opacity-[0.55] blur-[120px]"
        >
          <div className="h-full w-full rounded-full bg-[radial-gradient(closest-side,rgba(233,196,106,0.16),transparent)]" />
        </motion.div>
        <motion.div
          style={{ y: glowY }}
          className="absolute top-[70vh] -left-[10vw] h-[50vh] w-[45vw] rounded-full bg-[radial-gradient(closest-side,rgba(123,224,173,0.10),transparent)] blur-[110px]"
        />
        <motion.div
          style={{ y: glowY }}
          className="absolute top-[140vh] -right-[10vw] h-[55vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(143,184,240,0.09),transparent)] blur-[120px]"
        />
      </div>
    </>
  );
}

/* ── Scramble text ──────────────────────────────────────────
   Decodes the string on mount — engine-console flavour.     */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&/\\<>*+=-";

export function Scramble({
  text,
  className,
  speed = 34,
}: {
  text: string;
  className?: string;
  speed?: number;
}) {
  const [out, setOut] = useState(text);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 2);
      setOut(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < revealed) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (revealed >= text.length) window.clearInterval(id);
    }, speed);

    return () => window.clearInterval(id);
  }, [text, speed]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}
