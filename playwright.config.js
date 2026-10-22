const { defineConfig, devices } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./tests",
  use: { baseURL: "http://127.0.0.1:4388" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    {
      name: "mobile",
      use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" },
    },
  ],
  webServer: [
    {
      command: "npx http-server . -a 127.0.0.1 -p 4388 -c-1",
      url: "http://127.0.0.1:4388",
      reuseExistingServer: false,
    },
    {
      command: "npx http-server dist -a 127.0.0.1 -p 4389 -c-1",
      url: "http://127.0.0.1:4389/click-me-gbk/",
      reuseExistingServer: false,
    },
  ],
});
