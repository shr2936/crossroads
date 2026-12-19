import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:8192' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 5'] } },
  ],
  webServer: { command: 'npm run build && npx vite preview --port 8192 --strictPort', url: 'http://localhost:8192', reuseExistingServer: false, timeout: 120_000 },
});
