import { config } from '@repo/eslint-config/vue';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    rules: {
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off', 
      '@typescript-eslint/no-unsafe-member-access': 'off',
    },
  },
  {
    ignores: ['eslint.config.mjs'],
  },
];
