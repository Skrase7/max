import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import { nextJsConfig } from "@repo/eslint-config/next-js";

const fsdLayers = ["_app", "_pages", "widgets", "features", "entities", "shared"];

const fsdLayerConfigs = fsdLayers.slice(1).map((layer, index) => {
  const higherLayers = fsdLayers.slice(0, index + 1).join("|");

  return {
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: `^(?:@/|(?:\\.\\.?/)+(?:src/)?)(?:${higherLayers})(?:/|$)`,
              message: `Слой ${layer} не может импортировать модули из верхних слоёв FSD.`,
            },
          ],
        },
      ],
    },
  };
});

export default defineConfig([
  ...nextJsConfig,
  ...fsdLayerConfigs,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [tseslint.configs.recommended],
    // Неизвестные имена в TypeScript проверяет компилятор.
    rules: { "no-undef": "off" },
  },
]);
