import { Section } from "@/components/section"
import type { Project } from "@/sanity/types"

import { ProjectsCarousel } from "./projects-carousel"

// Tar imot prosjektene fra page.tsx. isFallback er true når plassholdere vises
export function Projects({ projects, isFallback }: { projects: Project[]; isFallback: boolean }) {
  return (
    <Section
      id="prosjekter"
      eyebrow="Prosjekter"
      title="Utvalgte prosjekter"
      // Viser en annen ingress når prosjektene er plassholdere
      intro={
        isFallback
          ? "Eksempelprosjekter. Ekte prosjekter hentes fra Sanity så snart de er publisert."
          : "Et utvalg av ting jeg har designet og bygget."
      }
    >
      <ProjectsCarousel projects={projects} />
    </Section>
  )
}
