// Runs after `vp build`: stores every file the practice app needs, so that it
// works offline (dist/app/sw.js, which only controls /app/).
import { generateSW } from "workbox-build";

const { count, size, warnings } = await generateSW({
  globDirectory: "dist",
  globPatterns: ["app/**/*.{html,png,webmanifest}", "assets/**/*", "favicon.svg"],
  // Entries are resolved from the worker's own URL, one folder below dist.
  modifyURLPrefix: { "": "../" },
  dontCacheBustURLsMatching: /assets\//,
  // /app/?unit=x is the same page as /app/.
  ignoreURLParametersMatching: [/.*/],
  swDest: "dist/app/sw.js",
  skipWaiting: true,
  clientsClaim: true,
  cleanupOutdatedCaches: true,
  sourcemap: false,
});

if (warnings.length > 0) throw new Error(warnings.join("\n"));
console.log(`Service worker: ${count} files, ${Math.round(size / 1024)} kB available offline`);
