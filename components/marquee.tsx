import { marqueeItems } from "@/lib/content";

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-hidden
      className="relative z-10 border-y border-line bg-ink-2/40 py-5 backdrop-blur-sm"
    >
      <div className="mask-fade-x overflow-hidden">
        <div className="marquee-track">
          {row.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex shrink-0 items-center gap-8 px-8 font-mono text-[0.72rem] tracking-[0.24em] whitespace-nowrap text-ash uppercase"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-ember/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
