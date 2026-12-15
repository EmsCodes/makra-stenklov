import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { Reveal } from "@/components/reveal"

// Egenskapene (props) en seksjon kan ta imot. ? betyr valgfri
type SectionProps = {
  id: string
  title: string
  eyebrow?: string
  intro?: ReactNode
  className?: string
  children: ReactNode
}

/** Felles ramme for seksjonene på forsiden. */
export function Section({ id, title, eyebrow, intro, className, children }: SectionProps) {
  // Id til overskriften, slik at <section> kan kobles til den med aria-labelledby
  const headingId = `${id}-tittel`

  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 sm:py-28", className)}>
      {/* Begrenser bredden og sentrerer innholdet */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Liten overtittel, overskrift og eventuell ingress, som tones inn */}
        <Reveal className="mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
              {eyebrow}
            </p>
          )}
          <h2 id={headingId} className="text-4xl font-bold sm:text-5xl">
            {title}
          </h2>
          {intro && <div className="mt-4 text-lg leading-relaxed text-foreground/85">{intro}</div>}
        </Reveal>
        {/* Her kommer innholdet som er sendt inn mellom <Section> og </Section> */}
        {children}
      </div>
    </section>
  )
}
