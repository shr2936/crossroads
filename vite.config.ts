import { defineConfig } from 'vite';

// Relative base so the built site works from any sub-folder of a static host.
export default defineConfig({
  base: './',
  test: { include: ['tests/unit/**/*.test.ts'] },
} as Parameters<typeof defineConfig>[0]);
