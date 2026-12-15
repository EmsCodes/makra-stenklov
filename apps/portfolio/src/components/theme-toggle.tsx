"use client"

import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

import { Button } from "@workspace/ui/components/button"

const order = ["dark", "light", "system"] as const
type Theme = (typeof order)[number]

const labels: Record<Theme, string> = {
  dark: "Mørkt tema",
  light: "Lyst tema",
  system: "Systemtema",
}

const subscribe = () => () => {}

/** Bytter mellom mørkt, lyst og systemtema. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  // Unngår hydreringsavvik: temaet er bare kjent i nettleseren
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

  const current: Theme = mounted && order.includes(theme as Theme) ? (theme as Theme) : "dark"
  const next = order[(order.indexOf(current) + 1) % order.length] as Theme
  const Icon = current === "dark" ? Moon : current === "light" ? Sun : Monitor

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={`${labels[current]}. Bytt til ${labels[next].toLowerCase()}`}
      title={labels[current]}
    >
      <Icon className="size-5" aria-hidden />
    </Button>
  )
}
