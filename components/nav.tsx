"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { navLinks, person, site } from "@/lib/content";
import { Magnetic } from "./primitives";

export function Nav() {
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useMotionValueEvent(scrollY, "change", (v) => setCondensed(v > 40));

  // Spy on sections so the pill always says where you are.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 md:pt-6">
      <div className="shell">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-50 mx-auto flex items-center justify-between rounded-full border px-3 py-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow,max-width] duration-700 md:px-4"
          style={{
            maxWidth: condensed ? "44rem" : "58rem",
            backgroundColor: condensed
              ? "rgba(11,11,15,0.82)"
              : "rgba(11,11,15,0.45)",
            borderColor: condensed
              ? "rgba(237,234,227,0.14)"
              : "rgba(237,234,227,0.07)",
            boxShadow: condensed
              ? "0 20px 60px -30px rgba(0,0,0,0.9)"
              : "0 0 0 rgba(0,0,0,0)",
          }}
        >
          <a
            href="#top"
            className="group flex items-center gap-2.5 rounded-full px-3 py-1.5 font-mono text-[0.8rem] tracking-tight text-bone"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="pulse-ring absolute inset-0 rounded-full" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
            <span className="font-semibold">{site.handle}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative block rounded-full px-3.5 py-2 text-[0.82rem] text-bone-dim transition-colors duration-300 hover:text-bone"
                >
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-[rgba(237,234,227,0.07)]"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.28} className="hidden md:block">
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-bone px-4 py-2 text-[0.82rem] font-semibold text-ink transition-[transform,background-color] duration-500 hover:bg-ember"
              >
                Let&rsquo;s talk
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-bone md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className="absolute left-0 block h-px w-4 bg-current transition-transform duration-400"
                  style={{
                    transform: open
                      ? "translateY(6px) rotate(45deg)"
                      : "translateY(0)",
                  }}
                />
                <span
                  className="absolute left-0 top-1.5 block h-px w-4 bg-current transition-opacity duration-300"
                  style={{ opacity: open ? 0 : 1 }}
                />
                <span
                  className="absolute left-0 top-3 block h-px w-4 bg-current transition-transform duration-400"
                  style={{
                    transform: open
                      ? "translateY(-6px) rotate(-45deg)"
                      : "translateY(0)",
                  }}
                />
              </span>
            </button>
          </div>
        </motion.nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-ink/97 backdrop-blur-2xl md:hidden"
          >
            <div className="shell flex h-full flex-col justify-center gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 * i,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-baseline gap-4 border-b border-line py-5 font-display text-3xl"
                >
                  <span className="font-mono text-xs text-ember">
                    0{i + 1}
                  </span>
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={`mailto:${person.email}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-8 rounded-full bg-bone px-6 py-3.5 text-center font-semibold text-ink"
              >
                Let&rsquo;s talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
