import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://api.demoblaze.com",

    specPattern: "tests/e2e/**/*.cy.ts",
    supportFile: "src/support/e2e.ts",
    fixturesFolder: "tests/fixtures",
    video: false,
    screenshotOnRunFailure: false,
    defaultCommandTimeout: 15000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    retries: {
      runMode: 2,
      openMode: 0,
    },

    setupNodeEvents(_on, config) {
      return config;
    },
  },
});
