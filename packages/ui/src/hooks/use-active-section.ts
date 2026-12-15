"use client"

import { useEffect, useState } from "react"

/**
 * Returnerer id-en til seksjonen som er mest synlig i viewporten.
 * Brukes til å markere aktiv lenke i navigasjonen.
 */
export function useActiveSection(ids: readonly string[], rootMargin = "-45% 0px -50% 0px") {
  // Id-en til den aktive seksjonen
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    // Avbryt hvis nettleseren ikke støtter IntersectionObserver
    if (typeof IntersectionObserver === "undefined") return

    // IntersectionObserver sier fra når et element kommer inn i eller ut av skjermbildet
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin },
    )

    // Be observeren følge med på hver seksjon
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    // Rydd opp når komponenten forsvinner
    return () => observer.disconnect()
  }, [ids, rootMargin])

  return active
}
