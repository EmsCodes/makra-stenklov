# Makra-Stenkløv: porteføljen til Endre

En-sides portefølje som viser ferdigheter i frontendutvikling, UX/UI, webdesign og KI.
Målgruppen er arbeidsgivere og kunder, så både siden og koden er arbeidsprøver.

- **Språk:** Svar på norsk. Tekst på siden, `aria-label` og kodekommentarer skrives på norsk bokmål. Kode, filnavn og commits skrives på engelsk.
- **Mer om oppsettet:** `README.md`. Er README og koden uenige, gjelder koden. Si fra om avviket.

## Stack og struktur

Turborepo med pnpm workspaces. Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui, Motion og Sanity.

- `apps/portfolio`: selve nettsiden. Har egne regler i `apps/portfolio/CLAUDE.md`.
- `apps/studio`: Sanity Studio. Skjemaene ligger i `schemaTypes/`.
- `packages/ui`: delte komponenter og hooks. Skal ikke kjenne til Sanity eller innholdet i én app.
- `packages/tailwind-config/theme.css`: farger, fonter og andre tokens.
- `packages/eslint-config` og `packages/tsconfig`: felles oppsett.

## Kommandoer

Kjør fra rotmappen. Bruk alltid `pnpm`, aldri `npm` eller `yarn`.

- Utvikling: `pnpm dev:portfolio` (port 3000) eller `pnpm dev:studio` (port 3333)
- Formatering: `pnpm format`
- Sjekker: `pnpm lint`, `pnpm typecheck`, `pnpm test`
- Én testfil: `pnpm --filter portfolio exec vitest run <sti fra apps/portfolio>`
- Bygg: `pnpm build:portfolio` eller `pnpm build` (alle apper)
- Ende-til-ende: `pnpm build:portfolio && pnpm test:e2e` (testene kjører mot det ferdige bygget)
- Ny pakke, etter avtale: `pnpm --filter <app eller pakke> add <navn>`

## Slik jobber du

- Vær kritisk. Si tydelig fra når en løsning jeg foreslår er dårlig, forklar hvorfor, og foreslå et bedre alternativ med fordeler og ulemper før du koder.
- Små, tydelige oppgaver gjør du direkte. Legg frem en kort plan først når endringen berører flere pakker, datamodellen i Sanity eller utseendet på hele siden.
- Spør når kravene er uklare og feil valg er dyrt å endre. Ellers velger du det enkleste og sier hva du antok.
- Hold deg til oppgaven. Nevn andre problemer du ser, men ikke fiks dem uoppfordret.
- Spør før du legger til pakker, også shadcn-komponenter som trekker inn nye. Vurder først om CSS, React eller det som er installert holder.
- TypeScript (6.0), ESLint (9) og `overrides` i `pnpm-workspace.yaml` er låst med vilje. Ikke oppgrader eller fjern dem uten avtale.
- Ikke påstå at noe virker uten å ha testet det. Si fra når du er usikker.
- Jobb på egen gren og bruk pull request. Ikke push til `main`.

## Kode

- Velg den enkleste løsningen som dekker behovet. Ingen abstraksjoner «for sikkerhets skyld».
- Følg mønstrene som finnes. Se etter en eksisterende komponent, hook eller token før du lager en ny.
- Lag komponenten i appen først. Flytt den til `packages/ui` når flere apper trenger den, eller når den er helt uavhengig av innholdet.
- Små komponenter med ett ansvar. Filnavn i kebab-case, navngitte eksporter.
- Unngå `any` og `as` som skjuler typefeil. Fjern ubrukt kode og `console.log`.
- Kommentarer forklarer hvorfor, ikke hva.

## Design

- Bruk semantiske klasser som `bg-background`, `text-foreground`, `text-heading` og `border-border`. Ikke skriv hex-farger i komponenter. Nye farger legges i `theme.css` for både lys og mørk modus.
- Mørk modus er standard, men alt skal fungere i begge.
- Playfair Display (`font-heading`) er for overskrifter, Montserrat (`font-sans`) for brødtekst.
- Rødfargen `#F56457` har 5.0:1 mot `#252525`, men bare 4.0:1 mot `#353535` (kort) og 2.9:1 mot `#F8F8F8`. Bruk den ikke til liten tekst på kort. På lys bakgrunn brukes `--brand-red-strong` til tekst.
- `#505050` er for svak til tekst og nødvendige kanter på mørk bakgrunn. Bruk `text-muted-foreground` til dempet tekst.

## Ikoner

- Bruk Lucide (`lucide-react`) til alle vanlige ikoner: https://lucide.dev/icons
- Bruk Simple Icons til merkevarelogoer: https://simpleicons.org. Unntak: LinkedIn finnes ikke der, så bruk `LinkedinIcon` i `apps/portfolio/src/components/brand-icons.tsx`.
- Ikke bland inn andre ikonbiblioteker.
- Dekorative ikoner har `aria-hidden="true"`.
- Knapper med bare ikon har `aria-label` på selve knappen, og ikonet inni har `aria-hidden="true"`.
- Ikoner som gir informasjon alene, uten tekst ved siden av, har `role="img"` og `aria-label`.

## Tilgjengelighet (WCAG 2.2 AA)

- Semantisk HTML først. ARIA bare når HTML ikke strekker til.
- Alt kan brukes med tastatur, har synlig fokus og logisk fokusrekkefølge. Fokus skal ikke havne bak den faste headeren.
- Kontrast: minst 4.5:1 for vanlig tekst, 3:1 for stor tekst og UI-elementer. Sjekk begge temaer, også tekst over bilder.
- Ikke bruk farge alene for å formidle informasjon.
- Én `h1`, og ingen hopp i overskriftsnivåene.
- Meningsfull alt-tekst på bilder. Dekorative bilder har `alt=""`, dekorative ikoner har `aria-hidden`.
- Dra- og sveipebevegelser har alltid et alternativ med knapp og tastatur.

## Responsivt design

- Mobil først, fra 320 px og opp, uten horisontal scroll. Skal tåle 200 % zoom og lange norske ord.
- La innholdet styre brytningspunktene. Bruk `rem`, `clamp()`, grid og flexbox fremfor faste pikselbredder.
- Trykkflater er minst 44 × 44 px (`min-h-11`). Ingen funksjon skal kreve hover.

## Sikkerhet

- Aldri hemmeligheter i kode, git eller `NEXT_PUBLIC_`- og `SANITY_STUDIO_`-variabler. De to siste havner i nettleseren.
- Nye miljøvariabler legges i `.env.example` uten ekte verdier, og i `turbo.json`.
- Send verdier som parametere til GROQ. Ikke sett dem inn i spørringen som tekst.
- Unngå `dangerouslySetInnerHTML`. Må det brukes, skal innholdet saniteres.
- Eksterne lenker fra CMS skal være `http(s)`.
- Får siden API-endepunkter eller Server Actions: valider all input på serveren, legg på rate limiting, skjul interne feilmeldinger og sjekk tilgang der noe er beskyttet.
- Samle inn så få personopplysninger som mulig (GDPR). Spør før du legger til sporing eller lagring av brukerdata.

## Før du sier deg ferdig

1. Kjør `pnpm format`, `pnpm lint`, `pnpm typecheck`, `pnpm test` og `pnpm build:portfolio`, og rett feilene. Er bare dokumentasjon endret, holder `pnpm format:check`. Er Studio endret, kjør også `pnpm build:studio`.
2. Er layout, navigasjon eller interaksjon endret: kjør `pnpm test:e2e`, og se på siden i mobil- og desktopbredde, i lys og mørk modus.
3. Legg til eller oppdater tester når oppførselen endres.
4. Gå gjennom egne endringer med kritisk blikk: sikkerhet, tilgjengelighet og mobil.
5. Oppsummer kort hva som er endret, hva som ikke er testet, og hva jeg bør sjekke selv.
