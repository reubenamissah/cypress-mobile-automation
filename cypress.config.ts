import { defineConfig } from 'cypress';
import dotenv from 'dotenv';
import { DEFAULT_DEVICE, resolveDevice } from './cypress/support/devices';

// Loaded with require: the package only publishes an "exports" map, which Node resolves fine
// but older TypeScript module settings cannot see.
const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin') as {
  plugin: (config: Cypress.PluginConfigOptions) => Cypress.PluginConfigOptions;
};

dotenv.config({ quiet: true });

const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:4173';

export default defineConfig({
  e2e: {
    baseUrl: BASE_URL,
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',

    // Reporting and artefacts
    video: process.env.VIDEO === 'on',
    screenshotOnRunFailure: true,

    // Stability: retry flaky tests in CI-style runs, never while you are debugging in `cypress open`
    retries: { runMode: 2, openMode: 0 },
    defaultCommandTimeout: 6000,

    // Public run settings. Override on the command line: --expose device=iphone15
    expose: { device: DEFAULT_DEVICE },

    setupNodeEvents(on, config) {
      // Apply the selected device profile: screen size and browser identity.
      const device = resolveDevice(config.expose.device);
      config.viewportWidth = device.width;
      config.viewportHeight = device.height;
      config.userAgent = device.userAgent;

      // Lets you filter tests by tag, e.g. --expose grepTags=@smoke
      cypressGrepPlugin(config);

      void on;
      return config;
    },
  },
});
