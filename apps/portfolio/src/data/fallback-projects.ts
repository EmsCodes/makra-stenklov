import type { Project } from "@/sanity/types"

/** Plassholderprosjekter som vises frem til ekte prosjekter er lagt inn i Sanity. */
export const fallbackProjects: Project[] = [
  {
    _id: "placeholder-1",
    title: "Designsystem for et SaaS-produkt",
    slug: null,
    summary:
      "Komponentbibliotek bygget med React, Tailwind og Storybook, med fokus på tilgjengelighet og konsistens.",
    categories: ["frontend", "ux-ui"],
    tags: ["React", "Tailwind CSS", "Storybook"],
    coverImage: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    _id: "placeholder-2",
    title: "Redesign av nettbutikk",
    slug: null,
    summary: "Brukertesting, wireframes og prototyper i Figma som økte konverteringen i kassen.",
    categories: ["ux-ui", "webdesign"],
    tags: ["Figma", "Brukertesting", "Prototyping"],
    coverImage: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    _id: "placeholder-3",
    title: "KI-assistent for kundeservice",
    slug: null,
    summary:
      "Chatgrensesnitt med strømming av svar, bygget med Next.js og en språkmodell i bunnen.",
    categories: ["frontend", "ki"],
    tags: ["Next.js", "TypeScript", "LLM"],
    coverImage: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    _id: "placeholder-4",
    title: "Nettside for et arkitektkontor",
    slug: null,
    summary: "Visuell identitet og nettside der store bilder og rolig typografi får styre.",
    categories: ["webdesign"],
    tags: ["Figma", "Typografi", "Next.js"],
    coverImage: null,
    liveUrl: null,
    repoUrl: null,
  },
]
