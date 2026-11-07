import sharedConfig from "taya-dev-standards/prettier";

export default {
  ...sharedConfig,
  plugins: ["prettier-plugin-astro"],
  overrides: [{ files: "*.astro", options: { parser: "astro" } }],
};
