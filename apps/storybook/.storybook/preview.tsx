import { withThemeByClassName } from "@storybook/addon-themes"
import type { Preview, ReactRenderer } from "@storybook/nextjs-vite"
import { Montserrat, Playfair_Display } from "next/font/google"
import { useLayoutEffect } from "react"

import "./preview.css"

// Samme fonter som i apps/portfolio/src/app/layout.tsx
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
})

const fontClasses = [playfair.variable, montserrat.variable]

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    // Bakgrunnen følger temaet, så Storybooks egen bakgrunnsvelger er unødvendig
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: ["Introduction", "Foundations", "Primitives", "Composites", "Sections", "Pages"],
      },
    },
  },
  decorators: [
    // Fontvariablene må ligge på <html>, som i porteføljen, for at body skal arve dem
    function WithFonts(Story) {
      useLayoutEffect(() => {
        document.documentElement.classList.add(...fontClasses)
      }, [])

      return <Story />
    },
    withThemeByClassName<ReactRenderer>({
      themes: { Dark: "dark", Light: "light" },
      defaultTheme: "Dark",
    }),
  ],
}

export default preview
