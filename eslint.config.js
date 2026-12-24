const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    files: ['__tests__/**'],
    languageOptions: {
      globals: { expect: 'readonly', jest: 'readonly', test: 'readonly' },
    },
  },
  { ignores: ['dist/*', '.expo/*', 'android/*', 'ios/*'] },
]);
