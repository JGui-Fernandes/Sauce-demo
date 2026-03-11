const { defineConfig } = require("cypress");
const base_url = require("./cypress/fixtures/urls.json").base_url

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: base_url,
  },
});
