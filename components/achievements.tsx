import { achievements } from "@/lib/content";
import { Reveal, SectionHeading } from "./primitives";

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 scroll-mt-28 py-24 md:py-36">
      <div className="shell">
        <SectionHeading eyebrow="Achievements" lead="Honors &" tail="milestones" />
        <Reveal className="mt-14">
          <article className="relative overflow-hidden rounded-3xl border border-ember/50 bg-gradient-to-br from-ember/15 via-ink-2 to-ink-2 p-7 shadow-[0_0_60px_rgba(233,196,106,0.10)] md:p-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-ember">
              Featured recognition · IGDC 2026
            </p>
            <h3 className="mt-4 font-display text-3xl font-bold text-bone md:text-5xl">
              Web Game Runner-up
            </h3>
            <p className="mt-3 text-base text-bone-dim md:text-lg">
              BlastBox — Runner-up in the IGDC Web Game category.
            </p>
          </article>
        </Reveal>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {achievements.filter(item => item.title !== "Web Game Runner-up").map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.05}>
              <article className="panel panel-hover h-full p-6 md:p-8">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ember">
                  {item.organization}{"date" in item ? ` · ${item.date}` : ""}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-bone">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-bone-dim">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
