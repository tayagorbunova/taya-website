export default {
  extends: ["taya-dev-standards/stylelint"],
  ignoreFiles: ["dist/**", ".claude/**"],
  overrides: [
    {
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
  ],
};
