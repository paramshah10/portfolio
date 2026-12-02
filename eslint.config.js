// Flat-config port of the old `@nuscout` shared config (abandoned, pinned to
// ESLint 4 / Prettier 1): enforce Prettier formatting and disallow `var`.
const prettier = require('eslint-plugin-prettier');
const prettierOptions = require('./.prettierrc.js');

module.exports = [
  {
    files: ['_scripts/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    plugins: { prettier },
    rules: {
      'prettier/prettier': ['error', prettierOptions],
      'no-var': 'error',
    },
  },
];
