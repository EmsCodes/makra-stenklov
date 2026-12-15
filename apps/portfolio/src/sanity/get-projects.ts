import { fallbackProjects } from "@/data/fallback-projects"

import { client } from "./client"
import { PROJECTS_QUERY } from "./queries"
import type { Project } from "./types"

export type ProjectsResult = { projects: Project[]; isFallback: boolean }

/**
 * Henter prosjekter fra Sanity. Hvis Sanity ikke svarer eller ikke har innhold
 * ennå, vises plassholderprosjekter slik at siden aldri blir tom.
 */
export async function getProjects(): Promise<ProjectsResult> {
  try {
    const projects = await client.fetch<Project[]>(
      PROJECTS_QUERY,
      {},
      { next: { revalidate: 60, tags: ["project"] } },
    )
    if (projects.length > 0) return { projects, isFallback: false }
  } catch (error) {
    console.warn("[sanity] Klarte ikke å hente prosjekter, bruker plassholdere.", error)
  }
  return { projects: fallbackProjects, isFallback: true }
}
