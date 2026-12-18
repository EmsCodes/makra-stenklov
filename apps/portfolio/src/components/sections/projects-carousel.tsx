"use client"

import { ExternalLink } from "lucide-react"
import Image from "next/image"

import { Carousel3D } from "@workspace/ui/components/carousel-3d"

import { urlFor } from "@/sanity/image"
import type { Project } from "@/sanity/types"

/** Prosjektene i en roterende 3D-ring. Kobler prosjektdataene til den delte Carousel3D-komponenten. */
export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  return (
    <Carousel3D
      // Navnet skjermlesere leser opp for karusellen
      label="Utvalgte prosjekter"
      // Prosjektene fra Sanity (eller plassholderne)
      items={projects}
      // Sanity-id-en er unik, så den brukes som nøkkel
      getKey={(p) => p._id}
      // Tittelen brukes i «2 av 3: Tittel»
      getItemLabel={(p) => p.title}
      // Hvert prosjekt tegnes som et RingCard
      renderItem={(project) => <RingCard project={project} />}
    />
  )
}

/** Kompakt kort med bilde og tittel, laget for å stå i ringen. */
function RingCard({ project }: { project: Project }) {
  return (
    // article: hvert kort er en selvstendig innholdsbit.
    // Høyere format på mobil (4:5) og nettbrett (4:3), bredt på store skjermer (16:10)
    <article className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-brand-ink shadow-2xl transition-shadow sm:aspect-[4/3] lg:aspect-[16/10]">
      {/* Har prosjektet bilde, hentes det fra Sanity. Ellers vises forbokstaven i tittelen */}
      {project.coverImage ? (
        <Image
          src={urlFor(project.coverImage).width(900).height(560).url()}
          alt={project.coverImage.alt ?? ""}
          fill
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 60vw, 72vw"
          className="pointer-events-none object-cover"
          // Hindrer at nettleseren drar bildet i stedet for å rotere karusellen
          draggable={false}
        />
      ) : (
        <div
          aria-hidden
          className="flex h-full items-center justify-center bg-gradient-to-br from-brand-charcoal to-brand-ink font-heading text-7xl text-brand-red/60"
        >
          {project.title.charAt(0)}
        </div>
      )}
      {/* Mørk gradient bak teksten sikrer kontrast mot bildet (WCAG 1.4.3) */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-5 pt-16">
        {/* Tittelen er h3, siden seksjonsoverskriften «Utvalgte prosjekter» er h2 */}
        <h3 className="text-xl leading-tight font-semibold text-white sm:text-2xl">
          {project.title}
        </h3>
        {/* line-clamp-2 kutter beskrivelsen etter to linjer */}
        {project.summary && (
          <p className="mt-1 line-clamp-2 text-sm text-white/85">{project.summary}</p>
        )}
        {/* Lenken vises bare hvis prosjektet har en adresse. min-h-11 gir 44 px treffflate */}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline"
          >
            <ExternalLink aria-hidden className="size-4" /> Se prosjektet
            {/* Ekstra tekst for skjermlesere: hvilket prosjekt, og at lenken åpner ny fane */}
            <span className="sr-only">{project.title} (åpnes i ny fane)</span>
          </a>
        )}
      </div>
    </article>
  )
}
