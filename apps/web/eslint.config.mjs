import { config } from '@repo/eslint-config/vue';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    ignores: ['eslint.config.js', 'dist/**', 'node_modules/**', 'public/**'],
  },
];
