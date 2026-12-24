import { defineConfig } from "@playwright/test";

const smtp = {
  ENQUIRY_TO_EMAIL: "inbox@example.test",
  SMTP_HOST: "127.0.0.1",
  SMTP_PORT: "2525",
  SMTP_USER: "site@example.test",
  SMTP_PASS: "test-only",
};

/** Run "npm run build" first. One server has a test mailbox, the other has none. */
export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  workers: 2,
  use: { baseURL: "http://localhost:3101" },
  webServer: [
    { command: "npx next start -p 3101", port: 3101, env: smtp },
    {
      command: "npx next start -p 3102",
      port: 3102,
      env: { ENQUIRY_TO_EMAIL: "", SMTP_HOST: "", SMTP_USER: "", SMTP_PASS: "" },
    },
  ],
});
