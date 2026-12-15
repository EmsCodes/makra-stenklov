import { defineQuery } from "next-sanity"

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]
  | order(coalesce(order, 999) asc, publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    categories,
    tags,
    coverImage { ..., "alt": alt },
    liveUrl,
    repoUrl
  }
`)
