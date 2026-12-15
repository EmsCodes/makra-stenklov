import nextCoreWebVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"
import prettier from "eslint-config-prettier"
import turbo from "eslint-plugin-turbo"

/**
 * ESLint-oppsett for Next.js-apper. Inkluderer React, hooks, jsx-a11y og Next-regler.
 * @type {import("eslint").Linter.Config[]}
 */
export const nextJsConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  prettier,
  {
    plugins: { turbo },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  {
    ignores: [
      ".next/**",
      "out/**",
      "next-env.d.ts",
      "playwright-report/**",
      "test-results/**",
      "coverage/**",
    ],
  },
]

export default nextJsConfig
