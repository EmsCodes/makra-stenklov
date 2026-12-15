"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

/** Toner inn innhold når det scrolles inn i bildet. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    // motion.div er en vanlig div som kan animeres
    <motion.div
      className={className}
      // Starter usynlig og 24px lenger ned
      initial={{ opacity: 0, y: 24 }}
      // Blir synlig og glir på plass når elementet kommer inn i skjermbildet
      whileInView={{ opacity: 1, y: 0 }}
      // once: animer bare første gang. margin: start litt før elementet er helt synlig
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  )
}
