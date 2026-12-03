import sharedConfig from "taya-dev-standards/stylelint";

const SIZE_PROPERTIES = ["font-size", "/^margin/", "/^padding/", "/^(?!--).*gap$/"];

const [allowedValues, allowedValuesOptions] =
  sharedConfig.rules["declaration-property-value-allowed-list"];

export default {
  extends: ["taya-dev-standards/stylelint"],
  ignoreFiles: ["dist/**", ".claude/**"],
  rules: {
    "declaration-property-value-allowed-list": [
      Object.fromEntries(
        Object.entries(allowedValues).filter(([property]) => !SIZE_PROPERTIES.includes(property)),
      ),
      allowedValuesOptions,
    ],
  },
  overrides: [
    {
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
  ],
};
