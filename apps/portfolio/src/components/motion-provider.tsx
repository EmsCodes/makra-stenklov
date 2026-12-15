"use client"

import { MotionConfig } from "motion/react"
import type { ReactNode } from "react"

/** Respekterer brukerens innstilling for redusert bevegelse i alle animasjoner. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
