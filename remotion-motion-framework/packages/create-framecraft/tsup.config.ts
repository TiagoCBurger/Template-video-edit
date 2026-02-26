import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: false,
  sourcemap: false,
  clean: true,
  treeshake: true,
  shims: true,
  banner: {
    js: '#!/usr/bin/env node',
  },
})
