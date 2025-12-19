import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser, // if you also have browser code
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
  {
    files: ['**/chatbot.js'], // Specific configuration for your chatbot file
    languageOptions: {
      globals: {
        ...globals.node,
        process: 'readonly',
      },
    },
  },
];