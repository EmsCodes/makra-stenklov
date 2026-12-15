"use client"

import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

import { Button } from "@workspace/ui/components/button"

// Rekkefølgen knappen går gjennom når man klikker
const order = ["dark", "light", "system"] as const
type Theme = (typeof order)[number]

// Tekstene som leses opp av skjermlesere og vises ved hover
const labels: Record<Theme, string> = {
  dark: "Mørkt tema",
  light: "Lyst tema",
  system: "Systemtema",
}

// Tom "abonner"-funksjon som useSyncExternalStore under trenger
const subscribe = () => () => {}

/** Bytter mellom mørkt, lyst og systemtema. */
export function ThemeToggle() {
  // Henter gjeldende tema og en funksjon for å bytte, fra next-themes
  const { theme, setTheme } = useTheme()
  // Unngår hydreringsavvik: temaet er bare kjent i nettleseren
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

  // Temaet som gjelder nå (mørkt før siden er lastet i nettleseren)
  const current: Theme = mounted && order.includes(theme as Theme) ? (theme as Theme) : "dark"
  // Neste tema i rekkefølgen. % gjør at vi starter på nytt etter siste
  const next = order[(order.indexOf(current) + 1) % order.length] as Theme
  // Velger ikon ut fra gjeldende tema: måne, sol eller skjerm
  const Icon = current === "dark" ? Moon : current === "light" ? Sun : Monitor

  // Knappen bytter til neste tema ved klikk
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
