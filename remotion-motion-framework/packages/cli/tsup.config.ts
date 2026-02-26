import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['bin/motion.ts'],
  format: ['esm'],
  dts: false,
  sourcemap: false,
  clean: true,
  treeshake: true,
  shims: true,
})
