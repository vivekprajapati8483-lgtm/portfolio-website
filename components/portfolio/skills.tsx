"use client"

import { motion } from "motion/react"
import {
  Cloud,
  Boxes,
  FileCode2,
  GitBranch,
  Activity,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

import { skillGroups } from "@/lib/portfolio-data"
import { Reveal, SectionHeading } from "@/components/portfolio/reveal"

const icons: Record<string, LucideIcon> = {
  aws: Cloud,
  k8s: Boxes,
  iac: FileCode2,
  cicd: GitBranch,
  monitor: Activity,
  sec: ShieldCheck,
}

export function Skills() {
  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          kicker="Tech stack"
          title="The toolchain I automate with."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.tag] ?? Cloud
            return (
              <Reveal key={group.title} delay={(i % 3) * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card/40 p-6 backdrop-blur"
                >
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand/0 to-brand/0 opacity-0 transition-opacity duration-500 group-hover:from-brand/8 group-hover:to-brand-3/8 group-hover:opacity-100" />

                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand/12 text-brand ring-1 ring-brand/20 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight">
                      {group.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-border/60 bg-background/40 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors group-hover:border-brand/25 group-hover:text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
