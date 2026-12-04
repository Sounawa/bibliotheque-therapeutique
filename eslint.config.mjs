import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const eslintConfig = [...nextCoreWebVitals, ...nextTypescript, {
  rules: {
    // TypeScript
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }],
    "@typescript-eslint/no-non-null-assertion": "warn",

    // React
    "react/no-unescaped-entities": "error",
    "react/display-name": "warn",
    "react-hooks/exhaustive-deps": "warn",

    // Next.js
    "@next/next/no-img-element": "warn",

    // Base JavaScript
    "prefer-const": "error",
    "no-debugger": "error",
    "no-unreachable": "error",
    "no-fallthrough": "error",
    "no-redeclare": "error",
    "no-empty": ["error", { allowEmptyCatch: true }],
    "no-irregular-whitespace": "error",
    "no-mixed-spaces-and-tabs": "error",
    "no-useless-escape": "error",
    "no-case-declarations": "error",
  },
}, {
  ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts", "examples/**", "skills", "prisma/**", "scripts/**", "tool-results/**", "tests/**", "data-source/**", "upload/**"]
}];

export default eslintConfig;
