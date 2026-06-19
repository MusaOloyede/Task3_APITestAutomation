
      const { defineConfig } = require('cypress');
      module.exports = defineConfig({
          reporter: 'cypress-mochawesome-reporter',
          e2e: {
              baseUrl: 'https://osc-ultimate-demo.mageplaza.com/rest/V1',
              experimentalWebKitSupport: true,
              setupNodeEvents(on, config) {
                  require('cypress-mochawesome-reporter/plugin')(on);
              }
          }
      });
    