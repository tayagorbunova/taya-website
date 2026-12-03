import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import astro from "eslint-plugin-astro";
import reactHooks from "eslint-plugin-react-hooks";
import sharedConfig from "taya-dev-standards/eslint";

export default [
  { ignores: ["dist/", ".astro/", ".claude/"] },

  ...astro.configs.recommended,

  ...sharedConfig,

  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    rules: {
      "check-file/filename-naming-convention": [
        "error",
        { "**/*.{ts,tsx,js,mjs,astro}": "KEBAB_CASE" },
        { ignoreMiddleExtensions: true },
      ],
    },
  },

  {
    files: ["src/pages/404.astro"],
    rules: { "check-file/filename-naming-convention": "off" },
  },

  {
    ...reactHooks.configs.flat.recommended,
    files: ["src/lab/**/*.{ts,tsx}"],
  },
];
