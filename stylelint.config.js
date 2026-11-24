export default {
  extends: ["taya-dev-standards/stylelint"],
  ignoreFiles: ["dist/**", "src/lab/**"],
  overrides: [
    {
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
  ],
};
