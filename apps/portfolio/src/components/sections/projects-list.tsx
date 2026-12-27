"use client"

import { useEffect, useRef, type CSSProperties } from "react"

import type { Project } from "@/sanity/types"

import { ProjectCard } from "./project-card"

/*
 * PROSJEKTKORTENE
 * Samme liste i tre oppsett. CSS velger oppsett, så kortene finnes bare én gang i HTML-en:
 *
 *   Mobil (under 700px)            Ett stort kort om gangen, som stables når du scroller
 *   Nettbrett (700px til 1279px)   To og to kort, som stables par for par
 *   Stor skjerm (fra 1280px)       Mosaikk der alle kortene ligger samlet
 *
 * 43.75rem er 700px. Grensen er valgt så også iPad mini på høykant (744px) får to og to.
 * xl er 1280px, så de fleste iPad-er på tvers får også to og to.
 *
 * --cols forteller JavaScript hvor mange kort som ligger i hver rad i bunken. 0 = ingen bunke
 */

/** Hvor mye et kort krymper for hver rad som legger seg oppå (0.04 = 4 %) */
const SHRINK = 0.04

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** Krymper kortene som ligger bak i bunken, litt etter hvert som neste rad legger seg oppå. */
function useStackedCards() {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list) return
    const cards = Array.from(list.children) as HTMLElement[]
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const update = () => {
      const cols = Number(getComputedStyle(list).getPropertyValue("--cols"))
      if (!cols || reducedMotion.matches) {
        cards.forEach((card) => (card.style.scale = ""))
        return
      }
      // Én måling per rad: hvor raden er nå, og hvor den stopper (top i CSS)
      const rows = cards
        .filter((_, i) => i % cols === 0)
        .map((card) => ({
          now: card.getBoundingClientRect().top,
          stop: parseFloat(getComputedStyle(card).top),
        }))
      // 0 = raden er langt unna, 1 = raden har lagt seg på plass i bunken
      const landed = rows.map((row) => clamp(1 - (row.now - row.stop) / (innerHeight * 0.6)))

      cards.forEach((card, i) => {
        const above = landed.slice(Math.floor(i / cols) + 1).reduce((sum, n) => sum + n, 0)
        card.style.scale = String(1 - above * SHRINK)
      })
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    reducedMotion.addEventListener("change", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      reducedMotion.removeEventListener("change", update)
    }
  }, [])

  return ref
}

export function ProjectsList({ projects }: { projects: Project[] }) {
  const ref = useStackedCards()

  return (
    <ul
      ref={ref}
      // after: litt tom plass nederst, så hele bunken blir stående et øyeblikk før den slipper
      className="flex flex-wrap gap-x-5 gap-y-[16svh] [--cols:1] after:h-0 after:w-full min-[43.75rem]:gap-y-[14svh] min-[43.75rem]:[--cols:2] xl:grid xl:auto-rows-[clamp(20rem,42svh,26rem)] xl:grid-cols-12 xl:gap-5 xl:[--cols:0] xl:after:hidden"
    >
      {projects.map((project, i) => (
        <li
          key={project._id}
          // Hver rad stopper litt lenger ned enn den forrige, så kantene bak synes
          style={{ "--rad-1": i, "--rad-2": Math.floor(i / 2) } as CSSProperties}
          className={[
            // Mobil: ett kort i bredden som fester seg under headeren (4rem)
            "sticky top-[calc(4rem+5svh+var(--rad-1)*0.875rem)] h-[66svh] w-full origin-top",
            // Nettbrett: to i bredden. Kortene krymper mot midten av paret, ikke hver for seg
            "min-[43.75rem]:top-[calc(4rem+5svh+var(--rad-2)*0.875rem)] min-[43.75rem]:h-[min(66svh,35rem)] min-[43.75rem]:w-[calc(50%-0.625rem)]",
            "min-[43.75rem]:odd:origin-[calc(100%+0.625rem)_0] min-[43.75rem]:even:origin-[-0.625rem_0]",
            // Er det et odde antall, fyller det siste kortet hele raden
            "min-[43.75rem]:last:odd:w-full min-[43.75rem]:last:odd:origin-top",
            // Stor skjerm: bredt, smalt, smalt, bredt
            "xl:static xl:col-span-5 xl:h-auto xl:w-auto xl:last:odd:col-span-12 xl:last:odd:w-auto xl:nth-[4n]:col-span-7 xl:nth-[4n+1]:col-span-7",
          ].join(" ")}
        >
          <ProjectCard project={project} index={i} />
        </li>
      ))}
    </ul>
  )
}
