"use client"

import { motion } from "motion/react"
import { Mail, Phone, ArrowUpRight, type LucideProps } from "lucide-react"

import { profile } from "@/lib/portfolio-data"
import { Reveal } from "@/components/portfolio/reveal"

function Linkedin(props: LucideProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width={props.size ?? 24}
      height={props.size ?? 24}
      className={props.className}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    Icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "/vivekprajapati",
    href: profile.linkedin,
    Icon: Linkedin,
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 py-24 sm:px-6 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[130px]" />
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-3 py-1.5 font-mono text-xs text-brand-2 backdrop-blur">
            <span className="size-2 rounded-full bg-brand-2" />
            status: open to work
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Let&apos;s automate <span className="text-gradient">your infra.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground sm:text-lg">
            Whether it&apos;s a flaky deploy, a monitoring blind spot, or a
            greenfield cloud setup — I&apos;d love to help. Reach out and
            let&apos;s ship.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {channels.map((c) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.label === "LinkedIn" ? "_blank" : undefined}
                rel="noreferrer"
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-border/70 bg-card/50 p-5 backdrop-blur transition-colors hover:border-brand/40"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-brand/12 text-brand ring-1 ring-brand/20">
                  <c.Icon className="size-5" />
                </span>
                <span className="text-xs tracking-wide text-muted-foreground uppercase">
                  {c.label}
                </span>
                <span className="flex items-center gap-1 font-mono text-sm break-all text-foreground">
                  {c.value}
                  <ArrowUpRight className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </motion.a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
