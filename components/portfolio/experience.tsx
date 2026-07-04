"use client"

import { motion } from "motion/react"
import { Briefcase, CheckCircle2 } from "lucide-react"

import { experience } from "@/lib/portfolio-data"
import { Reveal, SectionHeading } from "@/components/portfolio/reveal"

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-border/60 bg-card/20 px-4 py-24 sm:px-6 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" kicker="Experience" title="Where I've shipped." />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-[19px] w-px bg-gradient-to-b from-brand/60 via-border to-transparent md:left-[27px]" />

          {experience.map((job, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="relative pl-14 md:pl-20">
                <div className="glow-brand absolute left-0 grid size-10 place-items-center rounded-full border border-brand/30 bg-background text-brand md:size-14">
                  <Briefcase className="size-4 md:size-5" />
                </div>

                <div className="rounded-2xl border border-border/70 bg-card/50 p-6 backdrop-blur sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                      {job.role}
                    </h3>
                    <span className="rounded-full bg-brand/10 px-3 py-1 font-mono text-xs text-brand">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {job.company} · {job.location}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {job.highlights.map((h, hi) => (
                      <motion.li
                        key={hi}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, delay: hi * 0.06 }}
                        className="flex gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-2" />
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
