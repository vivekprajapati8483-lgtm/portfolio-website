"use client"

import * as React from "react"
import { motion, useInView, AnimatePresence } from "motion/react"
import { Check, GitCommit, Hammer, ShieldCheck, Server, Rocket, Activity } from "lucide-react"

import { pipelineStages } from "@/lib/portfolio-data"
import { SectionHeading } from "@/components/portfolio/reveal"

const stageIcons = [GitCommit, Hammer, ShieldCheck, Server, Rocket, Activity]

export function Pipeline() {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: false, margin: "-120px" })
  const [active, setActive] = React.useState(-1)

  React.useEffect(() => {
    if (!inView) return
    let i = -1
    setActive(-1)
    const id = setInterval(() => {
      i += 1
      if (i > pipelineStages.length) {
        i = -1
      }
      setActive(i)
    }, 900)
    return () => clearInterval(id)
  }, [inView])

  return (
    <section
      id="pipeline"
      className="relative overflow-hidden border-y border-border/60 bg-card/20 px-4 py-24 sm:px-6 md:py-32"
    >
      <div className="bg-dots absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        <SectionHeading
          index="04"
          kicker="How I work"
          title="One commit to production — automated."
        />

        <p className="-mt-6 mb-14 max-w-2xl text-muted-foreground">
          Every push flows through a pipeline I design to be fast, secure and
          observable. Push code, and the rest is machinery.
        </p>

        {/* Desktop: horizontal */}
        <div className="hidden md:block">
          <div className="relative flex items-stretch justify-between">
            <div className="absolute top-[38px] right-8 left-8 h-0.5 overflow-hidden rounded-full bg-border">
              <motion.div
                className="h-full bg-gradient-to-r from-brand via-brand-2 to-brand-3"
                initial={{ width: "0%" }}
                animate={{
                  width:
                    active < 0
                      ? "0%"
                      : `${Math.min((active / (pipelineStages.length - 1)) * 100, 100)}%`,
                }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />
            </div>

            {pipelineStages.map((stage, i) => (
              <StageNode
                key={stage.key}
                stage={stage}
                index={i}
                active={active}
                Icon={stageIcons[i]}
              />
            ))}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden">
          <div className="relative space-y-4 pl-2">
            <div className="absolute top-2 bottom-2 left-[26px] w-0.5 bg-border" />
            <motion.div
              className="absolute top-2 left-[26px] w-0.5 bg-gradient-to-b from-brand to-brand-3"
              animate={{
                height:
                  active < 0
                    ? "0%"
                    : `${Math.min((active / (pipelineStages.length - 1)) * 100, 100)}%`,
              }}
              transition={{ duration: 0.7 }}
            />
            {pipelineStages.map((stage, i) => {
              const Icon = stageIcons[i]
              const passed = active > i
              const current = active === i
              return (
                <div key={stage.key} className="relative flex items-center gap-4">
                  <NodeCircle passed={passed} current={current} Icon={Icon} />
                  <div className="rounded-xl border border-border/60 bg-card/50 px-4 py-2.5">
                    <div className="font-medium">{stage.label}</div>
                    <div className="font-mono text-xs text-muted-foreground">
                      {stage.sub}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function StageNode({
  stage,
  index,
  active,
  Icon,
}: {
  stage: (typeof pipelineStages)[number]
  index: number
  active: number
  Icon: typeof GitCommit
}) {
  const passed = active > index
  const current = active === index

  return (
    <div className="relative z-10 flex w-full flex-col items-center px-1 text-center">
      <NodeCircle passed={passed} current={current} Icon={Icon} />
      <motion.div
        animate={{
          opacity: current || passed ? 1 : 0.5,
          y: current ? -2 : 0,
        }}
        className="mt-4"
      >
        <div className="text-sm font-semibold">{stage.label}</div>
        <div className="font-mono text-[11px] text-brand">{stage.sub}</div>
        <div className="mt-0.5 text-[11px] text-muted-foreground">
          {stage.tool}
        </div>
      </motion.div>
    </div>
  )
}

function NodeCircle({
  passed,
  current,
  Icon,
}: {
  passed: boolean
  current: boolean
  Icon: typeof GitCommit
}) {
  return (
    <motion.div
      animate={{
        scale: current ? 1.12 : 1,
        borderColor: passed || current ? "var(--brand)" : "var(--border)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="relative grid size-[52px] place-items-center rounded-full border-2 bg-background"
      style={{ boxShadow: current ? "0 0 28px -4px var(--brand)" : "none" }}
    >
      {current && (
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-brand"
          initial={{ opacity: 0.7, scale: 1 }}
          animate={{ opacity: 0, scale: 1.6 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
      <AnimatePresence mode="wait">
        {passed ? (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-brand-2"
          >
            <Check className="size-5" strokeWidth={3} />
          </motion.span>
        ) : (
          <motion.span
            key="icon"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={current ? "text-brand" : "text-muted-foreground"}
          >
            <Icon className="size-5" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
