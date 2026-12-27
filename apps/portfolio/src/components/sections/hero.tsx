import { ArrowDown } from "lucide-react"
import { Button } from "@workspace/ui/components/button"

import { Reveal } from "@/components/reveal"
import { siteConfig } from "@/config/site"

export function Hero() {
  return (
    // Hero er den første seksjonen. id="top" brukes av logo-lenken i headeren
    <section
      id="top"
      aria-labelledby="hero-tittel"
      className="relative flex min-h-[calc(100svh-4rem)] items-center"
    >
      {/* Tekst og knapper. Hver del tones inn litt etter den forrige (delay) */}
      <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
        <Reveal>
          <p className="mb-4 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            Hei, mitt navn er {siteConfig.name}
          </p>
        </Reveal>
        {/* 11.2vw hindrer at «Frontendutvikler» blir bredere enn skjermen på små mobiler */}
        <Reveal delay={0.1}>
          <h1
            id="hero-tittel"
            className="max-w-3xl text-[min(3rem,11.2vw)] leading-tight font-bold sm:text-7xl"
          >
            Frontendutvikler og Grafisk Designer
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Med solid kompetanse innen kode og design forener jeg brukeropplevelse og
            funksjonalitet.
          </p>
        </Reveal>
        {/* asChild gjør at knappestilen brukes på lenken i stedet for en <button> */}
        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <a href="#prosjekter">Se prosjektene mine</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#kontakt">Ta kontakt</a>
          </Button>
        </Reveal>
      </div>

      {/* Pil nederst som hopper ned til Om meg */}
      <a
        href="#om-meg"
        aria-label="Scroll videre til Om meg"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce rounded-full p-2 text-foreground/70 hover:text-primary"
      >
        <ArrowDown className="size-6" aria-hidden />
      </a>
    </section>
  )
}
