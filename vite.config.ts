import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { removeMockServiceWorker, twd } from "twd-js/vite-plugin";
import { defineConfig, lazyPlugins } from "vite-plus";
import istanbul from "vite-plugin-istanbul";

// https://vite.dev/config/
export default defineConfig({
  staged: {
    "*": "vp check --fix",
    "*.twd.test.{ts,tsx}": "twd-lint --fix",
  },
  fmt: {},
  lint: {
    plugins: ["react", "typescript", "oxc"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": [
        "warn",
        {
          allowConstantExport: true,
        },
      ],
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  plugins: lazyPlugins(() => [
    react(),
    tailwindcss(),
    twd({
      testFilePattern: "/**/*.twd.test.{ts,tsx}",
      open: true,
      position: "left",
    }),
    removeMockServiceWorker(),
    istanbul({
      include: "src/*",
      exclude: ["node_modules", "**/*.twd.test.{ts,tsx}", "**/twd-tests/**"],
      requireEnv: !process.env.CI,
      extension: [".ts", ".tsx"],
      checkProd: false, // keeps coverage on under `dev:ci`, which serves in production mode
    }),
  ]),
  // Relative asset URLs, so the build works from any folder, e.g. a GitHub Pages
  // project site at /<repo>/. Each page (/ and /app/) has its own HTML file.
  base: "./",
  build: { rolldownOptions: { input: ["index.html", "app/index.html"] } },
  server: { port: 5180, strictPort: true },
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
});
