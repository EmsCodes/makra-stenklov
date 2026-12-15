import { Mail } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"
import { siteConfig } from "@/config/site"

export function Contact() {
  return (
    <Section
      id="kontakt"
      eyebrow="Kontakt"
      title="La oss snakke sammen"
      intro="Har du et prosjekt, en stilling eller bare lyst til å slå av en prat? Send meg gjerne en e-post."
    >
      {/* Kontaktknapper. E-post og lenker hentes fra config/site.ts */}
      <Reveal className="flex flex-wrap gap-4">
        <Button asChild size="lg">
          <a href={`mailto:${siteConfig.email}`}>
            <Mail aria-hidden /> {siteConfig.email}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon aria-hidden /> GitHub
            <span className="sr-only">(åpnes i ny fane)</span>
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedinIcon aria-hidden /> LinkedIn
            <span className="sr-only">(åpnes i ny fane)</span>
          </a>
        </Button>
      </Reveal>
    </Section>
  )
}
