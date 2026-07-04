"use client"

import * as React from "react"
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react"

import { profile, stats } from "@/lib/portfolio-data"
import { Reveal, SectionHeading } from "@/components/portfolio/reveal"

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" kicker="Who I am" title="Automation-first, security-minded." />

        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-2 font-mono text-xs">
              {["GitOps", "DevSecOps", "IaC", "Observability", "SRE mindset"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border/70 bg-card/50 px-3 py-1.5 text-muted-foreground"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/40 p-5 transition-colors hover:border-brand/40"
                >
                  <div className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {s.label}
                  </div>
                  <div className="absolute -right-6 -bottom-6 size-16 rounded-full bg-brand/10 blur-xl transition-opacity group-hover:opacity-100 opacity-0" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Counter({ value, suffix }: { value: string; suffix: string }) {
  const numeric = parseFloat(value)
  const isNumeric = !Number.isNaN(numeric) && /^[\d.]+$/.test(value)
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) =>
    value.includes(".") ? v.toFixed(1) : Math.round(v).toString()
  )
  const [display, setDisplay] = React.useState("0")

  React.useEffect(() => {
    if (!isNumeric || !inView) return
    const controls = animate(mv, numeric, { duration: 1.4, ease: [0.22, 1, 0.36, 1] })
    const unsub = rounded.on("change", (v) => setDisplay(v))
    return () => {
      controls.stop()
      unsub()
    }
  }, [inView, isNumeric, numeric, mv, rounded])

  return (
    <span ref={ref}>
      {isNumeric ? display : value}
      <span className="text-brand">{suffix}</span>
    </span>
  )
}
