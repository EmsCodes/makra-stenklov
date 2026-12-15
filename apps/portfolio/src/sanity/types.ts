import type { SanityImageSource } from "@sanity/image-url"

export type ProjectCategory = "frontend" | "ux-ui" | "webdesign" | "ki"

export type Project = {
  _id: string
  title: string
  slug: string | null
  summary: string | null
  categories: ProjectCategory[] | null
  tags: string[] | null
  coverImage: (SanityImageSource & { alt?: string | null }) | null
  liveUrl: string | null
  repoUrl: string | null
}
