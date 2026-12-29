// Loaded only by app/index.html. The worker (scripts/build-sw.mjs) lives next to
// that page, so it never controls the recap.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch((error: unknown) => {
    console.error("Offline mode is not available", error);
  });
  // Ask the browser not to evict the saved progress when it runs low on space.
  void navigator.storage?.persist?.();
}
