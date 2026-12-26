import { defineConfig, devices } from '@playwright/test';
const baseURL = 'http://127.0.0.1:4173';
export default defineConfig({
  testDir: 'e2e',
  workers: 2,
  timeout: 45000,
  expect: { timeout: 3500 },
  reporter: 'line',
  use: {
    baseURL,
    reducedMotion: 'reduce',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  webServer: { command: 'npm run preview', url: baseURL, env: { PORT: '4173' } },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
