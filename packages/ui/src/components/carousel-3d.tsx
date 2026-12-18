"use client"

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// STEG 1: Props. <T> gjør komponenten generisk, så den kan vise hva som helst
type Carousel3DProps<T> = {
  items: T[]
  /** Navn på karusellen for skjermlesere */
  label: string
  getKey: (item: T) => string
  /** Tekst per element, brukes i «2 av 3: Tittel» */
  getItemLabel: (item: T) => string
  renderItem: (item: T) => React.ReactNode
  /** Millisekunder mellom hvert bytte når den går av seg selv */
  interval?: number
  /** Minste antall kort i ringen. Få elementer gjentas, så ringen ikke får hull */
  minSlots?: number
}

// STEG 2: Redusert bevegelse. useSyncExternalStore leser en verdi utenfor React og
// oppdateres hvis innstillingen endres. På serveren antas true, så ingenting starter før vi vet
/** Leser «Reduser bevegelse» fra operativsystemet. */
function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    (callback) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)")
      query.addEventListener("change", callback)
      return () => query.removeEventListener("change", callback)
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  )
}

/**
 * Enkel 3D-karusell. CSS gjør all animasjon og geometri; React holder bare
 * styr på hvilket kort som står foran.
 */
export function Carousel3D<T>({
  items,
  label,
  getKey,
  getItemLabel,
  renderItem,
  interval = 3500,
  minSlots = 8,
}: Carousel3DProps<T>) {
  // STEG 3: Antall plasser. Med 3 prosjekter gjentas listen til 9 plasser
  const count = items.length
  // Gjenta listen til ringen har minst minSlots plasser
  const slots = count === 0 ? 0 : Math.ceil(Math.max(minSlots, count) / count) * count
  const reducedMotion = usePrefersReducedMotion()

  // STEG 4: State. position er det eneste tallet som styrer ringen.
  // position teller oppover for alltid (0, 1, 2, ...), så ringen alltid snurrer
  // samme vei i stedet for å hoppe baklengs når den har gått en runde
  const [position, setPosition] = React.useState(0)
  const [playing, setPlaying] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  // Hvor fingeren startet et sveip (null når ingen finger er nede)
  const swipeStartX = React.useRef<number | null>(null)

  // STEG 5: Utledede verdier. % slots gjør position om til en plass (0 til slots-1).
  // Plassen og elementet som står foran
  const activeSlot = ((position % slots) + slots) % slots
  const activeIndex = activeSlot % count
  const autoRotate = playing && !paused && !reducedMotion && count > 1

  // STEG 6: Automatisk rotasjon. setInterval øker position med fast mellomrom.
  // Funksjonen som returneres, stopper intervallet når det skal pause
  // Gå videre til neste kort med fast mellomrom
  React.useEffect(() => {
    if (!autoRotate) return
    const id = setInterval(() => setPosition((p) => p + 1), interval)
    return () => clearInterval(id)
  }, [autoRotate, interval])

  // STEG 7: Hopp til et kort (brukes når et kort får tastaturfokus).
  // Korteste vei til en plass: maks en halv runde fram eller tilbake
  const goToSlot = (slot: number) => {
    let delta = (((slot - activeSlot) % slots) + slots) % slots
    if (delta > slots / 2) delta -= slots
    setPosition((p) => p + delta)
  }

  if (count === 0) return null

  return (
    // STEG 8: Ytre <section>. Skjermlesere sier «Utvalgte prosjekter, karusell».
    // Lytterne fanger hover, fokus og piltaster fra alt inni
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="karusell"
      aria-label={label}
      // Pause mens musa er over eller fokus er inni
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false)
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setPosition((p) => p + 1)
        if (e.key === "ArrowLeft") setPosition((p) => p - 1)
      }}
    >
      {/* STEG 9: Knapper. Pauseknappen skjules ved redusert bevegelse (ringen går da aldri av seg selv) */}
      {/* Knappene kommer først, så pauseknappen nås før innholdet som beveger seg */}
      <div className="mb-4 flex justify-center gap-3">
        <ControlButton label="Forrige" onClick={() => setPosition((p) => p - 1)}>
          <ChevronLeft aria-hidden />
        </ControlButton>
        {!reducedMotion && (
          <ControlButton
            label={playing ? "Stopp automatisk rotasjon" : "Start automatisk rotasjon"}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          </ControlButton>
        )}
        <ControlButton label="Neste" onClick={() => setPosition((p) => p + 1)}>
          <ChevronRight aria-hidden />
        </ControlButton>
      </div>

      {/* STEG 10: Live-region */}
      {/* Leser opp kortet foran, men ikke mens ringen går av seg selv */}
      <p aria-live={autoRotate ? "off" : "polite"} className="sr-only">
        {`${activeIndex + 1} av ${count}: ${getItemLabel(items[activeIndex]!)}`}
      </p>

      {/* STEG 11: Scenen. perspective gir dybde, overflow-clip skjuler kortene utenfor kantene.
          touch-pan-y: nettleseren tar seg av scrolling opp og ned, mens sideveis sveip går til oss */}
      {/* Scenen. CSS-variablene styrer geometrien:
          --w = kortbredde (større på mobil og nettbrett), --n = antall plasser,
          --r = radius regnet ut med tan() */}
      <div
        className="touch-pan-y overflow-clip py-8 [--w:min(72vw,420px)] [perspective:1800px] md:[--w:min(60vw,460px)] lg:[--w:clamp(240px,34vw,420px)]"
        // STEG 11b: Sveip. Husk hvor fingeren startet, og bytt ett kort når den slippes
        // etter minst 40 px sideveis. Mus tas ikke med, så klikk på lenker virker som før
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") swipeStartX.current = e.clientX
        }}
        onPointerUp={(e) => {
          if (swipeStartX.current === null) return
          const dx = e.clientX - swipeStartX.current
          swipeStartX.current = null
          // Sveip mot venstre = neste kort, mot høyre = forrige
          if (Math.abs(dx) > 40) setPosition((p) => p + (dx < 0 ? 1 : -1))
        }}
        onPointerCancel={() => (swipeStartX.current = null)}
        style={
          {
            "--n": slots,
            "--r": "calc(var(--w) / 2 / tan(180deg / var(--n)) * 1.06)",
          } as React.CSSProperties
        }
      >
        {/* STEG 12: Ringen. translateZ skyver ringen bakover, rotateY snurrer den til kortet foran */}
        {/* Ringen. Alle kortene ligger i samme rutenettcelle, så høyden følger kortet.
            CSS-overgangen gjør rotasjonen myk (og slås av ved redusert bevegelse i globals.css) */}
        <ul
          className="grid place-items-center transition-transform duration-700 ease-out [transform-style:preserve-3d]"
          style={{
            transform: `translateZ(calc(var(--r) * -1)) rotateY(calc(360deg / var(--n) * ${-position}))`,
          }}
        >
          {/* STEG 13: Kortene, én <li> per plass */}
          {Array.from({ length: slots }, (_, slot) => {
            const index = slot % count
            const item = items[index]!
            const isCopy = slot >= count
            return (
              <li
                key={`${getKey(item)}-${slot}`}
                // Kopiene er bare pynt og skjules for tastatur og skjermlesere
                inert={isCopy || undefined}
                aria-hidden={isCopy || undefined}
                role={isCopy ? undefined : "group"}
                aria-roledescription={isCopy ? undefined : "lysbilde"}
                aria-label={isCopy ? undefined : `${index + 1} av ${count}: ${getItemLabel(item)}`}
                // Tabber du til et kort, snurrer ringen det fram
                onFocus={() => goToSlot(slot)}
                className={cn(
                  "w-(--w) transition-[filter] duration-500 [backface-visibility:hidden] [grid-area:1/1]",
                  slot === activeSlot ? "brightness-100" : "brightness-50",
                )}
                // Dreies til sin vinkel og skyves ut til kanten av sirkelen
                style={{
                  transform: `rotateY(calc(360deg / var(--n) * ${slot})) translateZ(var(--r))`,
                }}
              >
                {renderItem(item)}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Rund ikonknapp, 44 × 44 px treffflate (WCAG 2.5.8). */
function ControlButton(props: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={props.label}
      onClick={props.onClick}
      className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition-colors hover:bg-muted [&_svg]:size-5"
    >
      {props.children}
    </button>
  )
}
