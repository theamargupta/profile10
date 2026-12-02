import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-empty": ["warn", { allowEmptyCatch: false }],
      "no-restricted-syntax": [
        "warn",
        {
          selector: "TSAsExpression > TSAsExpression",
          message:
            "Double type cast bypasses the compiler. Fix the type instead of casting through it.",
        },
      ],
    },
  },
]);

export default eslintConfig;
