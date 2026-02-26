import fs from 'fs-extra'
import path from 'path'
import { fileURLToPath } from 'url'
import { DEPENDENCY_VERSIONS } from '../constants/dependency-versions.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export interface InstallerConfig {
  projectName: string
  projectPath: string
  typescript: boolean
  components: boolean
  premium: boolean
  packageManager: 'pnpm' | 'npm' | 'yarn'
}

/**
 * Install base FrameCraft template
 * Copies the base template (examples, screens, sequences, brand) to the target directory
 */
export async function installBase(config: InstallerConfig): Promise<void> {
  const { projectPath } = config

  // Get template path (from packages/create-framecraft/templates/base)
  const templatePath = path.resolve(__dirname, '../../templates/base')

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template not found at ${templatePath}`)
  }

  // Create project directory
  fs.ensureDirSync(projectPath)

  // Copy template files
  fs.copySync(templatePath, projectPath, {
    filter: (src) => {
      // Skip node_modules and dist directories
      if (src.includes('node_modules') || src.includes('dist')) {
        return false
      }
      return true
    },
  })

  // Update package.json with correct project name and dependencies
  const packageJsonPath = path.join(projectPath, 'package.json')
  const packageJson = fs.readJsonSync(packageJsonPath)

  packageJson.name = config.projectName
  packageJson.dependencies = {
    '@framecraft/core': DEPENDENCY_VERSIONS.framecraft.core,
    '@framecraft/editor': DEPENDENCY_VERSIONS.framecraft.editor,
    react: DEPENDENCY_VERSIONS.react.react,
    'react-dom': DEPENDENCY_VERSIONS.react.reactDom,
    remotion: DEPENDENCY_VERSIONS.remotion.remotion,
    '@remotion/cli': DEPENDENCY_VERSIONS.remotion.cli,
  }

  packageJson.devDependencies = {
    '@types/react': DEPENDENCY_VERSIONS.dev.typesReact,
    '@types/node': DEPENDENCY_VERSIONS.dev.typesNode,
    typescript: DEPENDENCY_VERSIONS.dev.typescript,
    prettier: '^3.8.1',
  }

  fs.writeJsonSync(packageJsonPath, packageJson, { spaces: 2 })
}
