import { Mail } from "lucide-react"

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { siteConfig } from "@/config/site"

export function SiteFooter() {
  // Henter årstallet automatisk, så copyright alltid er oppdatert
  const year = new Date().getFullYear()

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-heading text-xl font-bold text-heading">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">{siteConfig.role}</p>
        </div>

        {/* Ikonlenker til e-post, GitHub og LinkedIn */}
        <ul className="flex items-center gap-2" aria-label="Kontakt og sosiale medier">
          <li>
            <FooterLink href={`mailto:${siteConfig.email}`} label="Send e-post">
              <Mail className="size-5" aria-hidden />
            </FooterLink>
          </li>
          <li>
            <FooterLink href={siteConfig.links.github} label="GitHub (åpnes i ny fane)" external>
              <GithubIcon className="size-5" aria-hidden />
            </FooterLink>
          </li>
          <li>
            <FooterLink
              href={siteConfig.links.linkedin}
              label="LinkedIn (åpnes i ny fane)"
              external
            >
              <LinkedinIcon className="size-5" aria-hidden />
            </FooterLink>
          </li>
        </ul>

        <p className="text-sm text-muted-foreground">
          © {year} {siteConfig.name}. Alle rettigheter forbeholdt.
        </p>
      </div>
    </footer>
  )
}

// Liten hjelpekomponent for ikonlenkene i footeren
function FooterLink({
  href,
  label,
  external,
  children,
}: {
  href: string
  label: string
  external?: boolean
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
      // Eksterne lenker åpnes i ny fane. noopener noreferrer er av sikkerhetshensyn
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  )
}
