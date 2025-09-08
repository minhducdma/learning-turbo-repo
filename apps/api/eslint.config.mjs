// @ts-check
import { config } from '@repo/eslint-config/base';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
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
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
);
