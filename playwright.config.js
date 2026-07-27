module.exports = {
  testDir: "./e2e",
  testMatch: "**/*.spec.js",
  timeout: 45_000,
  use: {
    headless: true,
    viewport: { width: 1440, height: 1000 },
  },
};
