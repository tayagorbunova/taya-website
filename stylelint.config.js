export default {
  extends: ["taya-dev-standards/stylelint"],
  // Explorations skip accessibility and polish, so the lab isn't held to the site's rules. A piece meets them when it moves into the site.
  ignoreFiles: ["dist/**", "src/lab/**"],
  overrides: [
    {
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
  ],
};
