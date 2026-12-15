import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { getProjects } from "@/sanity/get-projects"

// Siden bygges statisk og oppdateres maks hvert minutt med nytt innhold fra Sanity
export const revalidate = 60

export default async function HomePage() {
  const { projects, isFallback } = await getProjects()

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects projects={projects} isFallback={isFallback} />
      <Contact />
    </>
  )
}
