"use client"

import { useEffect, useState } from "react"

/**
 * Returnerer id-en til seksjonen som er mest synlig i viewporten.
 * Brukes til å markere aktiv lenke i navigasjonen.
 */
export function useActiveSection(ids: readonly string[], rootMargin = "-45% 0px -50% 0px") {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [ids, rootMargin])

  return active
}
