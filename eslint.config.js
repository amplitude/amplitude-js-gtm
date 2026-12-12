const amplitudePlugin = require("@amplitude/eslint-plugin-amplitude");
const eslint = require("@eslint/js");
const prettierRecommended = require("eslint-plugin-prettier/recommended");
const globals = require("globals");

module.exports = [
  eslint.configs.recommended,
  prettierRecommended,
  {
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
      globals: globals.browser,
    },
    plugins: {
      "@amplitude/amplitude": amplitudePlugin,
    },
  },
];
