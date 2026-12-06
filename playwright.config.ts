import { defineConfig, devices } from "@playwright/test";

const ciEnvironmentUrl = process.env.CI_ENVIRONMENT_URL;
const baseURL = ciEnvironmentUrl || "http://127.0.0.1:3000";
const htmlReportFolder =
  process.env.PLAYWRIGHT_HTML_OUTPUT_DIR ||
  (ciEnvironmentUrl ? "playwright-report-finally" : "playwright-report");
const testOutputDir =
  process.env.PLAYWRIGHT_OUTPUT_DIR ||
  (ciEnvironmentUrl ? "test-results-finally" : "test-results");

export default defineConfig({
  testDir: "./e2e",
  outputDir: testOutputDir,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI
    ? [["list"], ["html", { open: "never", outputFolder: htmlReportFolder }]]
    : [["html", { open: "never", outputFolder: htmlReportFolder }]],
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: ciEnvironmentUrl
    ? undefined
    : {
        command:
          "yarn serve out -l tcp://127.0.0.1:3000 --no-clipboard --no-port-switching",
        url: "http://127.0.0.1:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 120 * 1000,
      },
});
