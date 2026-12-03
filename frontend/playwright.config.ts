import fs from "node:fs";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

const repoRoot = path.resolve(__dirname, "..");
const backendDir = path.join(repoRoot, "backend");
const pythonExe =
  process.platform === "win32" ? path.join(backendDir, ".venv", "Scripts", "python.exe") : "python";

const systemChrome =
  process.platform === "win32" &&
  fs.existsSync("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe")
    ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
    : undefined;

const backendEnv: Record<string, string> = {
  ENV: "test",
  USE_MOCK_DB: process.env.E2E_USE_MOCK_DB ?? "true",
  MONGODB_URI: process.env.MONGODB_URI ?? "mongodb://localhost:27017",
  MONGODB_DB_NAME: "vistarix_e2e_test",
  JWT_SECRET: "e2e-test-jwt-secret-must-be-at-least-32-bytes",
  IP_HASH_SALT: "e2e-test-ip-hash-salt",
  REVALIDATE_SECRET: "e2e-test-revalidate-secret",
  FRONTEND_URL: "http://127.0.0.1:3000",
  CORS_ORIGINS: "http://127.0.0.1:3000,http://localhost:3000",
  TURNSTILE_MODE: "bypass",
  EMAIL_PROVIDER: "console",
  STORAGE_PROVIDER: "memory",
  E2E_ADMIN_EMAIL: "e2e-admin@vistarix.example",
  E2E_ADMIN_PASSWORD: "E2eStrongPassword#2026",
  PORT: "8000",
};

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry",
    ...(systemChrome ? { launchOptions: { executablePath: systemChrome } } : {}),
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: [
    {
      command: `"${pythonExe}" -m uvicorn app.main:app --host 127.0.0.1 --port 8000`,
      cwd: backendDir,
      url: "http://127.0.0.1:8000/api/v1/health",
      reuseExistingServer: !process.env.CI,
      timeout: 30000,
      env: backendEnv,
    },
    {
      command: "npm run start -- -H 127.0.0.1 -p 3000",
      cwd: __dirname,
      url: "http://127.0.0.1:3000",
      reuseExistingServer: !process.env.CI,
      timeout: 60000,
      env: {
        SITE_URL: "http://127.0.0.1:3000",
        NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3000",
        BACKEND_URL: "http://127.0.0.1:8000",
        REVALIDATE_SECRET: "e2e-test-revalidate-secret",
        NEXT_PUBLIC_WHATSAPP_ENABLED: "true",
      },
    },
  ],
});
