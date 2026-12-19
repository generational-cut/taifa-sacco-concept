import { defineConfig, devices } from "@playwright/test";

// Every test runs twice: on a small phone and on a desktop screen.
export default defineConfig({
  testDir: "tests/e2e",
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: "http://localhost:4173", screenshot: "only-on-failure" },
  projects: [
    // iPhone SE emulation on Chromium: CI and setup-claude-code.sh only install Chromium.
    { name: "phone-375", use: { ...devices["iPhone SE"], browserName: "chromium", viewport: { width: 375, height: 740 } } },
    { name: "desktop-1440", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --port 4173 --strictPort",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
