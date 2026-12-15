import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Skills, skills } from "./skills"

describe("Skills", () => {
  it("viser en overskrift for seksjonen", () => {
    render(<Skills />)
    expect(
      screen.getByRole("heading", { level: 2, name: "Hva jeg kan hjelpe med" }),
    ).toBeInTheDocument()
  })

  it("viser alle fire ferdighetsområdene", () => {
    render(<Skills />)
    for (const skill of skills) {
      expect(screen.getByRole("heading", { level: 3, name: skill.title })).toBeInTheDocument()
    }
    expect(skills.map((s) => s.title)).toEqual(["Frontendutvikling", "UX/UI", "Webdesign", "KI"])
  })
})
