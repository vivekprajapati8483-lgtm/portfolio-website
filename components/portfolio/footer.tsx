import { Terminal } from "lucide-react"

import { profile } from "@/lib/portfolio-data"

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 font-mono text-sm">
          <span className="grid size-7 place-items-center rounded-md bg-brand/15 text-brand ring-1 ring-brand/30">
            <Terminal className="size-4" />
          </span>
          {profile.name}
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          Built with Next.js · Deployed on autopilot · © 2026
        </p>

        <a
          href="#top"
          className="font-mono text-xs text-muted-foreground transition-colors hover:text-brand"
        >
          back to top ↑
        </a>
      </div>
    </footer>
  )
}
