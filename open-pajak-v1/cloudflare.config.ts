import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'open-pajak',
    compatibilityDate: '2025-02-16',
    entrypoint: 'worker/_worker.js',
    workersDev: true,
    previewUrls: true,
    domains: ['openpajak.hamardikan.com'],
    env: {
      ASSETS: bindings.assets(),
    },
  },
})
