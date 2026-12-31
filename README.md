# Portefølje (monorepo)

Endres portefølje innen frontendutvikling, UX/UI, webdesign og KI. Repoet er et
**Turborepo**-monorepo med **pnpm workspaces**, slik at flere apper kan dele samme
komponenter, tema og oppsett.

## Innhold

```
apps/
  portfolio/          Next.js-appen (selve porteføljen)
  studio/             Sanity Studio (CMS for prosjekter)
  storybook/          Storybook, viser komponentene hver for seg
packages/
  ui/                 Delte shadcn/ui-komponenter, hooks og globale stiler
  tailwind-config/    Felles Tailwind v4-tema (farger, fonter) og PostCSS-oppsett
  tsconfig/           Delte TypeScript-oppsett (@workspace/typescript-config)
  eslint-config/      Delte ESLint-oppsett
```

**Teknologier:** Next.js 16 (App Router) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · shadcn/ui · next-themes · Motion · lucide-react · Sanity ·
Vercel Analytics og Speed Insights · Vitest · Playwright · ESLint · Prettier ·
Husky + lint-staged · GitHub Actions.

## Kom i gang

Krav: **Node 22.21+** (se `.nvmrc`) og **pnpm 10** (`corepack enable` gir riktig versjon).

```bash
pnpm install
pnpm dev:portfolio   # http://localhost:3000
pnpm dev:studio      # http://localhost:3333
pnpm dev:storybook   # http://localhost:6006
pnpm dev             # alle samtidig
```

Miljøvariabler er valgfrie lokalt, fordi Sanity-prosjektet (`s6uxlo32` /
`production`) er satt som standard. Vil du overstyre, kopier eksempelfilene:

```bash
cp apps/portfolio/.env.example apps/portfolio/.env.local
cp apps/studio/.env.example apps/studio/.env.local
```

## Nyttige kommandoer (fra rotmappen)

| Kommando               | Hva den gjør                                 |
| ---------------------- | -------------------------------------------- |
| `pnpm dev:portfolio`   | Starter porteføljen i utviklingsmodus        |
| `pnpm dev:studio`      | Starter Sanity Studio                        |
| `pnpm dev:storybook`   | Starter Storybook                            |
| `pnpm build`           | Bygger alle apper                            |
| `pnpm build:portfolio` | Bygger bare porteføljen                      |
| `pnpm build:storybook` | Bygger bare Storybook                        |
| `pnpm start:portfolio` | Kjører det bygde porteføljen (etter `build`) |
| `pnpm lint`            | ESLint i alle pakker                         |
| `pnpm typecheck`       | TypeScript-sjekk i alle pakker               |
| `pnpm test`            | Enhetstester med Vitest                      |
| `pnpm test:e2e`        | Playwright-tester (bygg porteføljen først)   |
| `pnpm format`          | Formaterer alt med Prettier                  |

Første gang du kjører Playwright lokalt: `pnpm --filter portfolio exec playwright install chromium`.

## Porteføljen (`apps/portfolio`)

En-sides portefølje man scroller nedover:

- **Header** – fast øverst, ankerlenker med myk scrolling og markering av aktiv
  seksjon, temaknapp (mørk → lys → system) og hamburgermeny på mobil.
- **Seksjoner** – Hero (med bakgrunnsbilde), Om meg, Ferdigheter, Prosjekter
  (fra Sanity) og Kontakt (bare lenker, ingen skjema).
- **Footer** – kontaktinfo, GitHub/LinkedIn og copyright.

Hvor ting ligger:

- `src/config/site.ts` – navn, beskrivelse, e-post og lenker. **Bytt ut plassholderne her.**
- `src/components/sections/` – én fil per seksjon. Teksten er plassholdere.
- `src/sanity/` – klient, GROQ-spørringer og typer. Hvis Sanity ikke svarer eller
  ikke har prosjekter, vises plassholderne i `src/data/fallback-projects.ts`.
- `src/app/` – layout, SEO-metadata, Open Graph-bilde, favicon, `sitemap.xml`,
  `robots.txt` og webmanifest.
- `src/assets/hero-bg.webp` – bakgrunnsbildet i hero.

Siden bygges statisk og henter nytt innhold fra Sanity maks hvert minutt (ISR).

**Tilgjengelighet:** hopp-til-innhold-lenke, synlige fokusmarkeringer,
semantiske landemerker og overskrifter, og alle animasjoner respekterer
`prefers-reduced-motion`.

## Tema og farger

Alt ligger i `packages/tailwind-config/theme.css`.

| Farge     | Bruk (mørk modus)                      |
| --------- | -------------------------------------- |
| `#252525` | Bakgrunn                               |
| `#353535` | Kort, header og footer                 |
| `#505050` | Kanter                                 |
| `#F8F8F8` | Brødtekst                              |
| `#F56457` | Overskrifter, knapper, lenker og fokus |
| `#EDE5D8` | Bakgrunn i lys modus og varme aksenter |

Merknader:

- Siden starter i **mørk modus**. Lys modus bruker kremfargen som bakgrunn og en
  mørkere rødtone (`#B4302A`) for overskrifter, fordi `#F56457` har for lav
  kontrast mot lys bakgrunn.
- Dempet tekst i mørk modus er `#BDBDBD`, siden `#505050` blir for svak som tekst.
- Fonter lastes med `next/font`: **Playfair Display** for overskrifter
  (`font-heading`) og **Montserrat** for brødtekst (`font-sans`).

Tokenene kan brukes som Tailwind-klasser, f.eks. `bg-background`, `text-heading`,
`bg-card`, `text-primary`, `border-border`, `bg-brand-cream`.

**Eget tema per app:** overstyr variablene i appens `globals.css`, f.eks.

```css
.dark {
  --primary: #ff7a6e;
}
```

## Delte komponenter (`packages/ui`)

Komponentene følger shadcn/ui sitt offisielle monorepo-oppsett og importeres slik:

```tsx
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
```

Legg til nye shadcn-komponenter fra app-mappen, så havner de i den delte pakken:

```bash
cd apps/portfolio
pnpm dlx shadcn@latest add dialog
```

## Storybook (`apps/storybook`)

Storybook viser komponentene hver for seg, i alle varianter og i lys og mørk modus.
Stories ligger ved siden av komponenten, for eksempel `button.stories.tsx`, og hentes
fra både `packages/ui/src` og `apps/portfolio/src`.

- Start `title` med gruppen i menyen: `Foundations`, `Primitives`, `Composites`,
  `Sections` eller `Pages`, for eksempel `Primitives/Button`.
- Fanen **Accessibility** viser brudd på tilgjengelighetskravene. De stopper ikke
  bygget ennå.
- `.storybook/storybook.lock` lages av Storybook og skal være med i git.

## Sanity Studio (`apps/studio`)

- Skjemaet for prosjekter ligger i `schemaTypes/project.ts` (tittel, slug,
  beskrivelse, kategorier, teknologier, bilde med alt-tekst, lenker, dato og rekkefølge).
- Første gang: kjør `pnpm dev:studio` og logg inn med Sanity-kontoen din.
  Hvis Studio klager på CORS, legg til `http://localhost:3333` under
  **API → CORS origins** på [sanity.io/manage](https://www.sanity.io/manage).
- Publiser Studio til `<navn>.sanity.studio` med `pnpm --filter studio deploy`.

> `pnpm-workspace.yaml` har en midlertidig `overrides`-blokk for to Sanity-pakker,
> fordi siste versjon peker på en avhengighet som ikke er publisert ennå. Den kan
> fjernes når `pnpm install` fungerer uten.

## Kvalitet og CI

- **Husky + lint-staged** kjører Prettier på endrede filer før hver commit.
- **GitHub Actions** (`.github/workflows/ci.yml`) kjører formatsjekk, lint,
  typesjekk, enhetstester, bygg og Playwright på hver pull request.

## Publisering på Vercel

1. Importer repoet på [vercel.com/new](https://vercel.com/new).
2. Velg **Root Directory** `apps/portfolio` (Vercel finner Turborepo og pnpm selv).
3. Sett `NEXT_PUBLIC_SITE_URL` til domenet ditt, slik at SEO og sitemap blir riktig.
4. Slå på **Analytics** og **Speed Insights** i prosjektet på Vercel.
5. Legg til produksjonsdomenet under CORS origins i Sanity hvis du henter innhold fra nettleseren.
