import { config } from '@repo/eslint-config/base';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    ignores: ['src/migrations/**/*', 'dist/migrations/**/*', 'migrations/**/*'],
  },
  {
    rules: {
      // Add any specific rules for the db package if needed
    },
  },
];
