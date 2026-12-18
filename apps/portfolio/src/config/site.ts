/**
 * Sentralt sted for innhold og lenker som brukes flere steder på siden.
 * Bytt ut plassholderne med ekte informasjon.
 */
export const siteConfig = {
  name: "Endre",
  logo: "Makra-Stenkløv",
  title: "Endre | Frontendutvikler, UX/UI-designer og KI-entusiast",
  role: "Frontendutvikler og designer",
  description:
    "Portefølje for Endre. Frontendutvikling, UX/UI, webdesign og kunstig intelligens, samlet på ett sted.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "nb_NO",
  email: "hei@example.com",
  location: "Norge",
  links: {
    github: "https://github.com/EmsCodes",
    linkedin: "https://www.linkedin.com/",
  },
} as const

export const navItems = [
  { id: "om-meg", label: "Om meg" },
  { id: "ferdigheter", label: "Ferdigheter" },
  { id: "prosjekter", label: "Prosjekter" },
  { id: "kontakt", label: "Kontakt" },
] as const

export type NavItem = (typeof navItems)[number]
