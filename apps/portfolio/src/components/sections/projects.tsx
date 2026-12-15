import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"
import type { Project } from "@/sanity/types"

import { ProjectCard } from "./project-card"

export function Projects({ projects, isFallback }: { projects: Project[]; isFallback: boolean }) {
  return (
    <Section
      id="prosjekter"
      eyebrow="Prosjekter"
      title="Utvalgte prosjekter"
      intro={
        isFallback
          ? "Eksempelprosjekter. Ekte prosjekter hentes fra Sanity så snart de er publisert."
          : "Et utvalg av ting jeg har designet og bygget."
      }
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <li key={project._id}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
