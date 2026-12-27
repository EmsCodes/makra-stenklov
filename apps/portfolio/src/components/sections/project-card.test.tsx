import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { fallbackProjects } from "@/data/fallback-projects"

import { ProjectCard } from "./project-card"

describe("ProjectCard", () => {
  it("viser tittel, beskrivelse og kategorier", () => {
    const project = fallbackProjects[0]!
    render(<ProjectCard project={project} />)

    expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument()
    expect(screen.getByText("Frontend")).toBeInTheDocument()
    expect(screen.getByText("UX/UI")).toBeInTheDocument()
    expect(screen.getByText(project.summary!)).toBeInTheDocument()
  })

  it("viser lenker når prosjektet har URL-er", () => {
    render(
      <ProjectCard
        project={{
          ...fallbackProjects[0]!,
          liveUrl: "https://example.com",
          repoUrl: "https://github.com/example/repo",
        }}
      />,
    )
    expect(screen.getByRole("link", { name: /se prosjektet/i })).toHaveAttribute(
      "href",
      "https://example.com",
    )
    expect(screen.getByRole("link", { name: /kode/i })).toHaveAttribute(
      "href",
      "https://github.com/example/repo",
    )
  })
})
