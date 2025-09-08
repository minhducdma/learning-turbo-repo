import { config } from '@repo/eslint-config/vue';

/** @type {import("eslint").Linter.Config[]} */
export default [
  // Global ignores must be first
  {
    ignores: [
      '**/dist/**',
      '**/build/**', 
      '**/node_modules/**',
      '**/coverage/**',
      '**/.turbo/**',
      'eslint.config.mjs'
    ],
  },
  ...config,
  {
    rules: {
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off', 
      '@typescript-eslint/no-unsafe-member-access': 'off',
    },
  },
];
