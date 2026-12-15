// Sanity-prosjektets ID og dataset er offentlige verdier. Standardverdiene gjør at
// siden fungerer uten .env.local, men kan overstyres med miljøvariabler.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "onmebmj7b"
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01"
