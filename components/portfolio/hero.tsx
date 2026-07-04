"use client"

import { motion } from "motion/react"
import { ArrowRight, Download, MapPin } from "lucide-react"

import { profile } from "@/lib/portfolio-data"
import { Terminal } from "@/components/portfolio/terminal"

const ease = [0.22, 1, 0.36, 1] as const

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden px-4 pt-28 pb-16 sm:px-6"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-2 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-2" />
            </span>
            Available for DevOps / SRE roles
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name.split(" ")[0]}{" "}
            <span className="text-gradient">{profile.name.split(" ")[1]}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 font-mono text-sm text-brand sm:text-base"
          >
            &gt; {profile.role} · AWS · Kubernetes · Terraform
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {profile.tagline} I build secure, self-healing cloud infrastructure
            and CI/CD pipelines that let teams ship with confidence.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground transition-all hover:shadow-[0_0_30px_-6px_var(--brand)] active:scale-95"
            >
              Let&apos;s build something
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-5 py-3 text-sm font-medium backdrop-blur transition-colors hover:bg-accent"
            >
              <Download className="size-4" />
              View work
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex items-center gap-2 font-mono text-xs text-muted-foreground"
          >
            <MapPin className="size-3.5 text-brand" />
            {profile.location}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
          className="[perspective:1200px]"
        >
          <Terminal />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute inset-x-0 bottom-6 z-10 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] tracking-widest text-muted-foreground uppercase">
          Scroll
          <span className="relative h-8 w-px overflow-hidden bg-border">
            <motion.span
              animate={{ y: [-32, 32] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 top-0 h-4 bg-brand"
            />
          </span>
        </div>
      </motion.div>
    </section>
  )
}

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_35%,black,transparent)]" />

      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-24 size-[42rem] rounded-full bg-brand/12 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-32 -bottom-24 size-[38rem] rounded-full bg-brand-3/12 blur-[120px]"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}
