import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://todomvc.com/examples/javascript-es6/dist/',
    supportFile: 'cypress/support/e2e.ts',
  },
});