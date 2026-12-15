import js from "@eslint/js"
import prettier from "eslint-config-prettier"
import turbo from "eslint-plugin-turbo"
import tseslint from "typescript-eslint"

/**
 * Felles ESLint-oppsett for alle pakker i monorepoet.
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  js.configs.recommended,
  ...tseslint.configs.recommended,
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
    ignores: ["dist/**", ".next/**", ".turbo/**", ".sanity/**", "coverage/**", "node_modules/**"],
  },
]

export default config
