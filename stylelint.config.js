export default {
  extends: ["taya-dev-standards/stylelint"],
  ignoreFiles: ["dist/**", "src/lab/**", ".claude/**"],
  overrides: [
    {
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
  ],
};
