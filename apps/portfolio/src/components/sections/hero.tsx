import { ArrowDown } from "lucide-react"
import Image from "next/image"

import { Button } from "@workspace/ui/components/button"

import { Reveal } from "@/components/reveal"
import { siteConfig } from "@/config/site"
// Bakgrunnsbildet importeres direkte, så Next.js kan optimalisere det
import heroBg from "@/assets/hero-bg.webp"
// Gjennomsiktige sirkler i #505050 som fader ut mot øvre høyre hjørne
import heroSirkler from "@/assets/hero-sirkler.svg"

export function Hero() {
  return (
    // Hero er den første seksjonen. id="top" brukes av logo-lenken i headeren
    <section
      id="top"
      aria-labelledby="hero-tittel"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      {/* Bakgrunnsbildet fyller hele seksjonen. priority laster det først, siden det vises med en gang */}
      <Image
        src={heroBg}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Overlegg som gir kontrast mellom bakgrunnsbildet og teksten */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/95 via-background/80 to-background"
      />
      {/* Sirkelmønsteret ligger over overlegget så det synes. Svakere i lys modus, der grått blir mørkt mot krem */}
      <Image
        src={heroSirkler}
        alt=""
        fill
        priority
        unoptimized
        className="pointer-events-none -z-10 object-cover opacity-40 dark:opacity-100"
      />

      {/* Tekst og knapper. Hver del tones inn litt etter den forrige (delay) */}
      <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
        <Reveal>
          <p className="mb-4 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            Hei, jeg er {siteConfig.name}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 id="hero-tittel" className="max-w-3xl text-5xl leading-tight font-bold sm:text-7xl">
            Jeg designer og bygger digitale opplevelser.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Frontendutvikling, UX/UI, webdesign og kunstig intelligens. Jeg lager brukervennlige,
            raske og tilgjengelige løsninger fra idé til ferdig produkt.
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
