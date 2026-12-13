import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import { nextJsConfig } from "@repo/eslint-config/next-js";

export default defineConfig([
  ...nextJsConfig,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [tseslint.configs.recommended],
    // Неизвестные имена в TypeScript проверяет компилятор.
    rules: { "no-undef": "off" },
  },
]);
