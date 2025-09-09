import { config } from '@repo/eslint-config/vue';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    files: ['**/*.vue'],
    rules: {
      // Use vue3-essential rules
      'vue/multi-word-component-names': 'warn',
      'vue/no-unused-vars': 'warn',
      'vue/require-default-prop': 'off',
    },
  },
];
