import { nextJsConfig } from "@repo/eslint-config/next-js";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nextJsConfig,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        babelOptions: { parserOpts: { plugins: ["jsx"] } },
      },
    },
    // JS-правила не учитывают ссылки на типы и JSX-элементы.
    rules: { "no-unused-vars": "off", "no-undef": "off" },
  },
];
