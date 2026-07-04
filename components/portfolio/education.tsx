import { GraduationCap } from "lucide-react"

import { education } from "@/lib/portfolio-data"
import { Reveal, SectionHeading } from "@/components/portfolio/reveal"

export function Education() {
  return (
    <section id="education" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          kicker="Education"
          title="Rooted in cybersecurity."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {education.map((edu, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="group h-full rounded-2xl border border-border/70 bg-card/40 p-6 transition-colors hover:border-brand/40">
                <span className="grid size-11 place-items-center rounded-xl bg-brand/12 text-brand ring-1 ring-brand/20">
                  <GraduationCap className="size-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold leading-snug">
                  {edu.school}
                </h3>
                <p className="mt-2 text-sm text-brand">{edu.degree}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {edu.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
