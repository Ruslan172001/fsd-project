import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";
import boundaries from "eslint-plugin-boundaries";
import prettier from "eslint-plugin-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import simpleImportSort from "eslint-plugin-simple-import-sort";

export default defineConfig([
  // 1. Базовые настройки Next.js
  ...nextVitals,
  ...nextTs,

  // 2. Глобальные игноры
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "node_modules/**",
    "next-env.d.ts",
    ".vercel/**",
    "coverage/**",
    "src/shared/ui/**",
  ]),

  // 3. Основной конфиг (правила для всех файлов)
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { React: "readonly", structuredClone: "readonly" },
    },
    settings: {
      "import/resolver": { typescript: { project: "./tsconfig.json" } },
      "boundaries/elements": [
        { mode: "full", type: "app", pattern: "src/app/**" },
        { mode: "full", type: "widgets", pattern: "src/widgets/**" },
        { mode: "full", type: "features", pattern: "src/features/**" },
        { mode: "full", type: "entities", pattern: "src/entities/**" },
        { mode: "full", type: "shared", pattern: "src/shared/**" },
      ],
    },
    plugins: {
      boundaries,
      "simple-import-sort": simpleImportSort,
      "react-hooks": reactHooks,
      prettier,
    },
    rules: {
      // === FSD BOUNDARIES ===
      "boundaries/element-types": [
        "error",
        {
          default: "disallow",
          rules: [
            { from: "app", allow: ["app", "widgets", "features", "shared"] },
            { from: "widgets", allow: ["widgets", "features", "entities", "shared"] },
            { from: "features", allow: ["features", "entities", "shared"] },
            { from: "entities", allow: ["entities", "shared"] },
            { from: "shared", allow: ["shared"] },
          ],
        },
      ],

      // === IMPORT SORT ===
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            ["^@?\\w", "^\\w"],
            ["^@/shared", "^@/entities", "^@/features", "^@/widgets", "^@/app"],
            ["^\\.", "^(\\.\\./)+", "^\\./"],
            ["\\.s?css$", "\\.(png|jpg|svg)$"],
          ],
        },
      ],
      "simple-import-sort/exports": "error",

      // === REACT HOOKS ===
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // === NEXT.JS BEST PRACTICES ===
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.name='fetch']",
          message: "Используй safeFetch из '@/shared/api' или хуки TSQ.",
        },
      ],

      // === TYPES ===
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports" }],

      // === PRETTIER INTEGRATION ===
      "prettier/prettier": "error",
    },
  },

  // 4. Отдельный конфиг: запрет Prisma в features/entities
  // ⚠️ Это должен быть ОТДЕЛЬНЫЙ объект в массиве defineConfig([...])
  {
    files: ["src/features/**/*", "src/entities/**/*"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@prisma/client", "@/lib/prisma"],
              message: "Prisma разрешен только в infrastructure/api слое.",
            },
          ],
        },
      ],
    },
  },

  // 5. Отключаем конфликтующие правила стиля (Prettier)
  eslintConfigPrettier,
]);
