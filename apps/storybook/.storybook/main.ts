import { fileURLToPath } from "node:url"

import type { StorybookConfig } from "@storybook/nextjs-vite"

const portfolioSrc = fileURLToPath(new URL("../../portfolio/src", import.meta.url))

const config: StorybookConfig = {
  framework: "@storybook/nextjs-vite",
  core: { disableTelemetry: true },
  stories: ["../../../packages/ui/src/**/*.stories.tsx", "../../portfolio/src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-themes", "@storybook/addon-a11y"],
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    resolve: {
      ...viteConfig.resolve,
      // Porteføljen importerer med "@/". Vite leser ikke tsconfig-en til en annen app
      alias: { ...viteConfig.resolve?.alias, "@": portfolioSrc },
    },
  }),
}

export default config
