import fs from 'fs-extra'
import path from 'path'
import type { InstallerConfig } from './base.js'

/**
 * Configure TypeScript for the project
 * The base template already includes tsconfig.json, so this is mostly a no-op
 * but can be used to customize TypeScript settings if needed
 */
export async function installTypescript(config: InstallerConfig): Promise<void> {
  const { projectPath } = config

  // Verify tsconfig.json exists
  const tsconfigPath = path.join(projectPath, 'tsconfig.json')
  if (!fs.existsSync(tsconfigPath)) {
    // Create a default tsconfig if it doesn't exist
    const defaultTsConfig = {
      compilerOptions: {
        target: 'ES2022',
        lib: ['ES2022', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        moduleResolution: 'bundler',
        jsx: 'react-jsx',
        strict: true,
        esModuleInterop: true,
        skipLibCheck: true,
        forceConsistentCasingInFileNames: true,
        resolveJsonModule: true,
        isolatedModules: true,
        noEmit: true,
      },
      include: ['src'],
      exclude: ['node_modules', 'dist', 'out'],
    }

    fs.writeJsonSync(tsconfigPath, defaultTsConfig, { spaces: 2 })
  }
}
