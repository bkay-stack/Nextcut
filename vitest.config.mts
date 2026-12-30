import { basename } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    react(),
    {
      // Next.js imports a photo as an object, where Vite gives only its path
      name: "next-images",
      enforce: "pre",
      load(id) {
        if (id.endsWith(".jpg")) {
          return `export default { src: "/${basename(id)}", width: 1, height: 1 }`;
        }
      },
    },
  ],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    include: ["__tests__/**/*.test.{ts,tsx}"],
    setupFiles: ["./vitest.setup.ts"],
  },
});
