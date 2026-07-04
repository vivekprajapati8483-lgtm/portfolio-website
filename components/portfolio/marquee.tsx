import { marqueeTech } from "@/lib/portfolio-data"

export function Marquee() {
  const row = [...marqueeTech, ...marqueeTech]
  return (
    <section className="relative border-y border-border/60 bg-card/30 py-6">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {row.map((tech, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center gap-3 font-mono text-lg font-medium text-muted-foreground/80 transition-colors hover:text-brand sm:text-xl"
            >
              <span className="text-brand/60">/</span>
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
