import Link from "next/link"

import { Button } from "@workspace/ui/components/button"

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-5xl font-bold">Fant ikke siden</h1>
      <p className="text-lg text-foreground/85">
        Siden du leter etter finnes ikke eller er flyttet.
      </p>
      <Button asChild>
        <Link href="/">Til forsiden</Link>
      </Button>
    </section>
  )
}
