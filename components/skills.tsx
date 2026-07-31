"use client";

import { motion } from "motion/react";
import { skillGroups } from "@/lib/content";
import { SectionHeading, Spotlight, staggerChild, staggerParent } from "./primitives";

export function Skills() {
  return (
    <section id="skills" className="relative z-10 scroll-mt-28 py-24 md:py-36">
      <div className="shell">
        <SectionHeading eyebrow="Toolbox" lead="Stack" tail="& tools" />

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{
                duration: 0.85,
                delay: gi * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Spotlight className="panel panel-hover h-full p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[0.6rem] tracking-[0.16em] text-ash uppercase">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.82rem] text-ash">{group.caption}</p>

                <motion.ul
                  variants={staggerParent}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {group.items.map((item) => (
                    <motion.li key={item} variants={staggerChild} className="chip">
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </Spotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
