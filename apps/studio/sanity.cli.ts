import { defineCliConfig } from "sanity/cli"

import { dataset, projectId } from "./env"

export default defineCliConfig({
  api: { projectId, dataset },
  // Settes når du kjører `pnpm deploy` første gang (gir <navn>.sanity.studio)
  // studioHost: "endre-portfolio",
})
