"use client";

import { motion } from "motion/react";
import { processSteps } from "@/lib/content";
import { SectionHeading, Spotlight, staggerChild, staggerParent } from "./primitives";

export function Process() {
  return (
    <section id="process" className="relative z-10 scroll-mt-28 py-24 md:py-36">
      <div className="shell">
        <SectionHeading eyebrow="How I work" lead="Dev" tail="process" />

        <motion.ol
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-70px" }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {processSteps.map((step) => (
            <motion.li key={step.no} variants={staggerChild}>
              <Spotlight className="panel panel-hover group h-full p-6 transition-transform duration-700 hover:-translate-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.7rem] tracking-[0.2em] text-ash">
                    {step.no}
                  </span>
                  <span className="h-px w-8 bg-line-strong transition-all duration-700 group-hover:w-14 group-hover:bg-ember" />
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-bone-dim">
                  {step.body}
                </p>
              </Spotlight>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
