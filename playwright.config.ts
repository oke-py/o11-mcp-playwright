import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { defineConfig, devices } from '@playwright/test';

const envFile = new URL('./.env', import.meta.url);
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

process.env.PLAYWRIGHT_BROWSERS_PATH ??= '0';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: { screenshot: 'on' },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://personal-5sidmxe8.outsystemscloud.com/Employees/',
      },
    },
  ],
});
