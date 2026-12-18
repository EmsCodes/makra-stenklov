// "use client" betyr at komponenten kjører i nettleseren (trengs for useState og klikk)
"use client"

import { X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"

import { useActiveSection } from "@workspace/ui/hooks/use-active-section"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { ThemeToggle } from "@/components/theme-toggle"
import { navItems, siteConfig } from "@/config/site"
import { MenuIcon } from "@/components/menu-icon"

// Lager en liste med id-ene til seksjonene, f.eks. ["om-meg", "ferdigheter", ...]
const sectionIds = navItems.map((item) => item.id)

export function SiteHeader() {
  // Finner ut hvilken seksjon som er synlig nå, så riktig lenke kan markeres
  const active = useActiveSection(sectionIds)
  // Holder styr på om mobilmenyen er åpen eller lukket
  const [open, setOpen] = useState(false)

  // Lukk mobilmenyen når brukeren trykker Escape. Lytteren fjernes igjen når menyen lukkes
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  // Selve headeren: logo til venstre, navigasjon i midten, knapper til høyre
  return (
    <header className="sticky top-0 z-50 bg-header backdrop-blur-md supports-[backdrop-filter]:bg-header">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logoen/navnet. Klikk tar deg til toppen av siden */}
        <a
          href="#top"
          className="font-heading text-2xl font-bold text-heading no-underline"
          onClick={() => setOpen(false)}
        >
          {siteConfig.logo}
          <span className="text-foreground">.</span>
        </a>

        {/* Navigasjon for store skjermer (skjules på mobil med "hidden md:block") */}
        <nav aria-label="Hovednavigasjon" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {/* Lager én lenke per seksjon. aria-current forteller skjermlesere hvilken som er aktiv */}
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                    active === item.id ? "text-primary" : "text-foreground/80",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Knapper til høyre: temabytter og hamburgermeny (bare på mobil) */}
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobilmeny"
            aria-label={open ? "Lukk meny" : "Åpne meny"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <MenuIcon />}
          </Button>
        </div>
      </div>

      {/* Mobilmenyen. Ligger oppå innholdet (absolute) i stedet for å dytte det ned.
          AnimatePresence lar menyen animeres både inn og ut */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobilmeny"
            aria-label="Mobilnavigasjon"
            className="absolute inset-x-0 top-full overflow-hidden bg-popover md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="flex flex-col px-4 py-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-3 text-base font-medium hover:text-primary",
                      active === item.id ? "text-primary" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
