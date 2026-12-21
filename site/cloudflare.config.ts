import { defineConfig } from "cf/config";

// Assets-only Worker: `npm run build` renders ./public, `cf deploy ./public` uploads it.
export default defineConfig({
  worker: {
    name: "open-pajak-site",
    compatibilityDate: "2026-11-01",
    workersDev: false,
    previewUrls: false,
    domains: ["open-pajak.hamardikan.com"],
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
