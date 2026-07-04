"use client"

import * as React from "react"
import { motion } from "motion/react"

type Line =
  | { type: "cmd"; text: string }
  | { type: "out"; text: string; tone?: "ok" | "muted" | "brand" }

const script: Line[] = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: "vivek — devops engineer", tone: "brand" },
  { type: "cmd", text: "terraform apply -auto-approve" },
  { type: "out", text: "Apply complete! 24 added, 0 destroyed.", tone: "ok" },
  { type: "cmd", text: "kubectl rollout status deploy/api" },
  { type: "out", text: 'deployment "api" successfully rolled out', tone: "ok" },
  { type: "cmd", text: "curl -s /healthz" },
  { type: "out", text: "200 OK · uptime 99.9%", tone: "ok" },
]

export function Terminal() {
  const [lineIdx, setLineIdx] = React.useState(0)
  const [charIdx, setCharIdx] = React.useState(0)
  const [done, setDone] = React.useState(false)

  React.useEffect(() => {
    if (lineIdx >= script.length) {
      setDone(true)
      return
    }
    const current = script[lineIdx]
    const speed = current.type === "cmd" ? 42 : 12

    if (charIdx < current.text.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), speed)
      return () => clearTimeout(t)
    }

    const pause = current.type === "cmd" ? 380 : 620
    const t = setTimeout(() => {
      setLineIdx((i) => i + 1)
      setCharIdx(0)
    }, pause)
    return () => clearTimeout(t)
  }, [lineIdx, charIdx])

  const toneClass = (tone?: string) =>
    tone === "ok"
      ? "text-brand-2"
      : tone === "brand"
        ? "text-brand"
        : "text-muted-foreground"

  return (
    <div className="glow-brand overflow-hidden rounded-xl border border-border/70 bg-[oklch(0.14_0.014_250)]/90 font-mono text-[13px] leading-relaxed shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2 border-b border-border/60 bg-white/[0.02] px-4 py-2.5">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-yellow-400/80" />
        <span className="size-3 rounded-full bg-green-400/80" />
        <span className="ml-2 text-xs text-muted-foreground">
          vivek@prod ~ deploy.sh
        </span>
      </div>

      <div className="min-h-[248px] space-y-1.5 p-4 sm:min-h-[268px]">
        {script.slice(0, lineIdx + 1).map((line, i) => {
          const isCurrent = i === lineIdx
          const text = isCurrent ? line.text.slice(0, charIdx) : line.text
          if (line.type === "cmd") {
            return (
              <div key={i} className="flex gap-2">
                <span className="text-brand-2 select-none">$</span>
                <span className="text-foreground">
                  {text}
                  {isCurrent && !done && (
                    <span className="cursor-blink ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-brand" />
                  )}
                </span>
              </div>
            )
          }
          return (
            <div key={i} className={`pl-4 ${toneClass(line.tone)}`}>
              {text}
            </div>
          )
        })}
        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-2 pt-1"
          >
            <span className="text-brand-2 select-none">$</span>
            <span className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-brand" />
          </motion.div>
        )}
      </div>
    </div>
  )
}
