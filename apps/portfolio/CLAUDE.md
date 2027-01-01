@AGENTS.md

# Regler for porteføljen

## Struktur

- `src/app/page.tsx` setter sammen forsiden. Hver seksjon er én fil i `src/components/sections/` og bruker rammen `Section`. Hero har egen ramme.
- Navn, lenker og menypunkter ligger i `src/config/site.ts`. Seksjonens `id` må være lik `id` i `navItems`, ellers slutter menyen å virke. Endres seksjonene, oppdater også `e2e/home.spec.ts`.
- `lucide-react` har ikke merkevareikoner. GitHub og LinkedIn ligger i `src/components/brand-icons.tsx`.

## Server og klient

- Bruk Server Components som standard. Legg `"use client"` så langt ned i treet som mulig, bare rundt det som trenger state, effekter eller Motion.
- Hent data på serveren og send dem ned som props.

## Innhold fra Sanity

- Spørringer ligger i `src/sanity/queries.ts` og typer i `src/sanity/types.ts`. Typene skrives for hånd, så endres et felt i `apps/studio/schemaTypes/`, må spørring, type og `src/data/fallback-projects.ts` oppdateres samtidig.
- Alle valgfrie felt kan være `null`. Siden skal fungere uten bilde, lenker og beskrivelse, og når Sanity ikke svarer.
- Siden er statisk og fornyes hvert minutt (ISR). Ikke gjør den dynamisk med `cookies()`, `headers()` eller `no-store` uten avtale.

## Animasjoner

- Bruk Motion eller CSS, og gjenbruk `Reveal` for enkel inntoning. Animer helst bare `transform` og `opacity`.
- `MotionProvider` og `globals.css` demper Motion-komponenter og CSS-animasjoner ved `prefers-reduced-motion`. Verdier styrt av scrolling (`useScroll`) eller egen JavaScript dekkes ikke. De må ha en rolig variant der alt innhold er synlig.
- Ikke ta over brukerens scrolling. Innholdet skal kunne nås med tastatur og ankerlenker, også midt i en scrolleffekt.

## Ytelse og SEO

- Bruk `next/image` med riktig `sizes`, og `next/font`. Bare det største bildet øverst på siden får `preload`.
- Unngå layout-hopp: sett av plass til bilder og innhold som lastes senere.
- Endres navn, tittel eller farger, sjekk også metadata, `opengraph-image.tsx` og `manifest.ts`.
