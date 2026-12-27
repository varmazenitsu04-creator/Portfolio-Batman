import { achievements } from "@/lib/content";
import { Reveal, SectionHeading } from "./primitives";

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 scroll-mt-28 py-24 md:py-36">
      <div className="shell">
        <SectionHeading eyebrow="Achievements" lead="Honors &" tail="milestones" />
        <ul className="mt-14 grid gap-3 md:grid-cols-2">
          {achievements.map((item, i) => (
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
