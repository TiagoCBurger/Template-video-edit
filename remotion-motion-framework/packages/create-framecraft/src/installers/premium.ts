import fs from 'fs-extra'
import path from 'path'
import chalk from 'chalk'
import { ensureAuthenticated } from '../auth/token-manager.js'
import { downloadPremiumTemplates } from '../auth/api-client.js'
import type { InstallerConfig } from './base.js'

/**
 * Install premium templates
 * Requires authentication and active subscription
 */
export async function installPremium(config: InstallerConfig): Promise<void> {
  const { projectPath } = config

  try {
    // Ensure user is authenticated
    const token = await ensureAuthenticated()

    // For now, download all available premium templates
    // In the future, we can let users choose which templates to install
    const availableTemplates = [
      'finance-dashboard',
      'saas-product-hero',
      'data-visualization',
    ]

    console.log(chalk.cyan('📥 Downloading premium templates...'))

    // Download templates from API
    const { templates } = await downloadPremiumTemplates(token, availableTemplates)

    // Install templates into project
    const templatesDir = path.join(projectPath, 'src/premium')
    await fs.ensureDir(templatesDir)

    for (const [templateName, templateData] of Object.entries(templates)) {
      const templatePath = path.join(templatesDir, templateName)
      await fs.ensureDir(templatePath)

      // Write template files
      for (const [filePath, content] of Object.entries(templateData.files)) {
        const fullPath = path.join(templatePath, filePath)
        await fs.ensureDir(path.dirname(fullPath))
        await fs.writeFile(fullPath, content, 'utf-8')
      }

      console.log(chalk.green(`  ✓ ${templateName}`))
    }

    console.log(chalk.green(`\n✅ ${availableTemplates.length} premium templates installed`))
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to install premium templates: ${error.message}`)
    }
    throw error
  }
}
