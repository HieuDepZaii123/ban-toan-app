import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// UI tests and their simulation checks. Kept apart from vite.config.ts so the PWA and payment-API plugins
// never load under test. The tsx scripts in scripts/ remain the tests for server and content.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    // Each isolated jsdom worker loads its own copy of the lesson library.
    maxWorkers: 2,
    testTimeout: 15000,
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["src/test/setup.ts"],
    restoreMocks: true,
    unstubGlobals: true,
  },
});
