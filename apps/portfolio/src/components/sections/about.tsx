import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"

// Korte fakta som vises i boksen til høyre. Endre teksten her
const facts = [
  { label: "Fokus", value: "Frontend, UX/UI, Webdesign og grafisk design" },
  { label: "Verktøy", value: "Next.js, Tailwind CSS, Adobe XD, Figma" },
  {
    label: "Interesse",
    value: "God og trygg anvendelse av KI i utvikling og brukervennlighet og tilgjengelighet",
  },
]

export function About() {
  return (
    // Section gir felles overskrift og luft. id brukes av lenkene i headeren
    <Section id="om-meg" eyebrow="Om meg" title="Litt om meg">
      <div className="grid gap-12 md:grid-cols-[3fr_2fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-foreground/90">
          <p>
            Dette er plassholdertekst. Her kan du fortelle hvem du er, hva du brenner for og hva som
            driver deg som utvikler og designer.
          </p>
          <p>
            Fortell gjerne om bakgrunnen din, hvordan du jobber og hva slags prosjekter du ønsker å
            jobbe med fremover.
          </p>
        </Reveal>
        {/* Faktaboks. <dl> er en "definisjonsliste" med par av tittel (dt) og verdi (dd) */}
        <Reveal delay={0.1}>
          <dl className="grid gap-6 rounded-xl border bg-card p-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-bold tracking-wide text-muted-foreground uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
