import { ExternalLink } from "lucide-react"
import Image from "next/image"

import { cn } from "@workspace/ui/lib/utils"

import { GithubIcon } from "@/components/brand-icons"
import { urlFor } from "@/sanity/image"
import type { Project, ProjectCategory } from "@/sanity/types"

// Oversetter kategori-verdiene fra Sanity til tekst som vises på siden
const categoryLabels: Record<ProjectCategory, string> = {
  frontend: "Frontend",
  "ux-ui": "UX/UI",
  webdesign: "Webdesign",
  ki: "KI",
}

// Fargene kortene går gjennom, i rekkefølge. Alle gir god nok kontrast på teksten (WCAG 1.4.3)
const colors = [
  "bg-brand-charcoal text-brand-offwhite",
  "bg-brand-red text-brand-ink",
  "bg-brand-cream text-brand-ink",
  "bg-brand-offwhite text-brand-ink",
]

const linkClass =
  "inline-flex min-h-11 items-center gap-2 font-semibold underline focus-visible:outline-current"

/**
 * Ett prosjektkort. Fyller høyden det får, og bildet tar plassen teksten ikke bruker.
 * @container gjør at oppsettet følger bredden på kortet, ikke skjermen: brede kort får
 * teksten ved siden av bildet, smale kort får den under.
 */
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article
      className={cn(
        "group @container h-full rounded-3xl border shadow-xl",
        colors[index % colors.length],
      )}
    >
      <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] gap-4 p-5 @min-[36rem]:grid-cols-[7fr_5fr] @min-[36rem]:grid-rows-1 @min-[36rem]:items-center @min-[36rem]:gap-6">
        <div className="relative h-full overflow-hidden rounded-xl bg-brand-ink">
          {/* Har prosjektet bilde, hentes det fra Sanity. Ellers vises forbokstaven i tittelen */}
          {project.coverImage ? (
            <Image
              src={urlFor(project.coverImage).width(1400).url()}
              alt={project.coverImage.alt ?? ""}
              fill
              sizes="(min-width: 80rem) 480px, (min-width: 43.75rem) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              aria-hidden
              className="flex h-full items-center justify-center bg-gradient-to-br from-brand-gray to-brand-ink font-heading text-7xl text-brand-red"
            >
              {project.title.charAt(0)}
            </div>
          )}
        </div>

        {/* && betyr "vis bare hvis verdien finnes" */}
        <div>
          {/* text-inherit: overskriften følger fargen på kortet i stedet for den røde standardfargen */}
          <h3 className="text-2xl leading-tight font-bold text-inherit @min-[36rem]:text-3xl">
            {project.title}
          </h3>
          {project.summary && (
            <p className="mt-2 line-clamp-3 @min-[36rem]:line-clamp-5">{project.summary}</p>
          )}
          {project.categories && project.categories.length > 0 && (
            <ul
              className="mt-2 flex flex-wrap gap-x-3 text-sm font-semibold"
              aria-label="Kategorier"
            >
              {project.categories.map((c) => (
                <li key={c}>{categoryLabels[c] ?? c}</li>
              ))}
            </ul>
          )}
          {/* Lenkene vises bare hvis prosjektet har dem. sr-only-tekst leses bare av skjermlesere */}
          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-1 flex flex-wrap gap-x-5 text-sm">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <ExternalLink aria-hidden className="size-4" /> Se prosjektet
                  <span className="sr-only">{project.title} (åpnes i ny fane)</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <GithubIcon aria-hidden className="size-4" /> Kode
                  <span className="sr-only">for {project.title} (åpnes i ny fane)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
