import { defineConfig } from "vitest/config";
import path from "path";
import { Plugin } from "vite";

// Treat .md imports as raw text (matches Next.js raw-loader config)
function markdownRawPlugin(): Plugin {
  return {
    name: "markdown-raw",
    transform(code, id) {
      if (id.endsWith(".md")) {
        return {
          code: `export default ${JSON.stringify(code)};`,
          map: null,
        };
      }
    },
  };
}

export default defineConfig({
  plugins: [markdownRawPlugin()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/__tests__/setup.ts"],
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
