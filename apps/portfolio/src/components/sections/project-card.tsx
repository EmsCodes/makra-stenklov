import { ExternalLink } from "lucide-react"
import Image from "next/image"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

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

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full overflow-hidden pt-0">
      {/* Bildefelt med fast format 16:9 */}
      <div className="relative aspect-video bg-muted">
        {/* Har prosjektet bilde, hentes det fra Sanity. Ellers vises forbokstaven i tittelen */}
        {project.coverImage ? (
          <Image
            src={urlFor(project.coverImage).width(1200).height(675).url()}
            alt={project.coverImage.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-full items-center justify-center bg-gradient-to-br from-brand-charcoal to-brand-ink font-heading text-5xl text-brand-red/60"
          >
            {project.title.charAt(0)}
          </div>
        )}
      </div>
      {/* Kategorier, tittel og kort beskrivelse. && betyr "vis bare hvis verdien finnes" */}
      <CardHeader>
        {project.categories && project.categories.length > 0 && (
          <ul className="mb-2 flex flex-wrap gap-2" aria-label="Kategorier">
            {project.categories.map((c) => (
              <li key={c}>
                <Badge>{categoryLabels[c] ?? c}</Badge>
              </li>
            ))}
          </ul>
        )}
        <CardTitle>{project.title}</CardTitle>
        {project.summary && (
          <CardDescription className="text-base text-foreground/80">
            {project.summary}
          </CardDescription>
        )}
      </CardHeader>
      {/* Teknologier og verktøy brukt i prosjektet */}
      {project.tags && project.tags.length > 0 && (
        <CardContent>
          <ul className="flex flex-wrap gap-2" aria-label="Teknologier">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Badge variant="outline">{tag}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      )}
      {/* Lenkeknapper vises bare hvis prosjektet har lenker. sr-only-tekst leses bare av skjermlesere */}
      {(project.liveUrl || project.repoUrl) && (
        <CardFooter className="mt-auto">
          {project.liveUrl && (
            <Button asChild size="sm">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden /> Se prosjektet
                <span className="sr-only">{project.title} (åpnes i ny fane)</span>
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild size="sm" variant="outline">
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <GithubIcon aria-hidden /> Kode
                <span className="sr-only">for {project.title} (åpnes i ny fane)</span>
              </a>
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
