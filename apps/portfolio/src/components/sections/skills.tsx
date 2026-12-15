import { Bot, Code2, LayoutTemplate, PenTool, type LucideIcon } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card"

import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"

// Hvordan ett ferdighetsområde ser ut
type Skill = {
  title: string
  description: string
  icon: LucideIcon
  tools: string[]
}

// De fire ferdighetsområdene. Legg til, fjern eller endre her. Eksporteres så testene kan bruke dem
export const skills: Skill[] = [
  {
    title: "Frontendutvikling",
    description: "Moderne, raske og tilgjengelige nettsider og apper.",
    icon: Code2,
    tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "UX/UI",
    description: "Brukerreiser, wireframes og prototyper basert på innsikt.",
    icon: PenTool,
    tools: ["Figma", "Brukertesting", "Prototyping", "Designsystemer"],
  },
  {
    title: "Webdesign",
    description: "Visuell identitet, typografi og layout som kommuniserer.",
    icon: LayoutTemplate,
    tools: ["Typografi", "Fargeteori", "Responsivt design", "Animasjon"],
  },
  {
    title: "KI",
    description: "Smarte funksjoner og grensesnitt drevet av språkmodeller.",
    icon: Bot,
    tools: ["LLM-er", "Promptdesign", "KI-verktøy", "Automatisering"],
  },
]

export function Skills() {
  return (
    <Section
      id="ferdigheter"
      eyebrow="Ferdigheter"
      title="Hva jeg kan hjelpe med"
      intro="Fire områder jeg jobber med, og verktøyene jeg bruker mest."
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Ett kort per område. delay gjør at kortene tones inn etter hverandre */}
        {skills.map((skill, i) => (
          <li key={skill.title}>
            <Reveal delay={i * 0.08} className="h-full">
              <Card className="h-full">
                <CardHeader>
                  {/* Ikonet fra lucide-react. aria-hidden skjuler det for skjermlesere */}
                  <skill.icon className="mb-2 size-8 text-primary" aria-hidden />
                  <CardTitle>{skill.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4">
                  <p className="text-foreground/85">{skill.description}</p>
                  {/* Verktøyene vises som små merkelapper (Badge) */}
                  <ul
                    className="mt-auto flex flex-wrap gap-2"
                    aria-label={`Verktøy innen ${skill.title}`}
                  >
                    {skill.tools.map((tool) => (
                      <li key={tool}>
                        <Badge variant="outline">{tool}</Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
