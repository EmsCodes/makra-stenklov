import { createClient } from "next-sanity"

import { apiVersion, dataset, projectId } from "./env"

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // CDN gir raske, hurtigbufrede svar for publisert innhold
  useCdn: true,
  perspective: "published",
})
