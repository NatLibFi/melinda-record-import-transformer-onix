import eslint from "@eslint/js";
import perfectionist from "eslint-plugin-perfectionist";
import globals from "globals";

export default [
  {
    ignores: ["node_modules"],
  },
  eslint.configs.recommended,
  {
    plugins: {
      perfectionist,
    },
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "single"],
      "no-console": "error",
      "perfectionist/sort-imports": [
        "error",
        {
          type: "alphabetical",
          customGroups: [
            {
              groupName: "shared-constants",
              elementNamePattern: ["constants"],
            },
            {
              groupName: "shared-utils",
              elementNamePattern: ["utils"],
            },
          ],
          groups: [
            ["type-external"],
            ["builtin"],
            ["external"],
            ["shared-constants"],
            ["shared-utils"],
            ["parent", "sibling"],
            ["named-type-parent", "named-type-sibling"],
          ],
          newlinesBetween: 1,
        },
      ],
    },
  },
];
