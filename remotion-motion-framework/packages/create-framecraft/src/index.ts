import { Command } from 'commander'
import inquirer from 'inquirer'
import chalk from 'chalk'
import ora from 'ora'
import path from 'path'
import fs from 'fs-extra'
import { installBase } from './installers/base.js'
import { installTypescript } from './installers/typescript.js'
import { installComponents } from './installers/components.js'
import { installPremium } from './installers/premium.js'

const program = new Command()

interface CliOptions {
  typescript?: boolean
  components?: boolean
  premium?: boolean
  packageManager?: 'pnpm' | 'npm' | 'yarn'
}

program
  .name('create-framecraft')
  .description('Create a new FrameCraft project')
  .version('0.1.0')
  .argument('[project-name]', 'Name of the project directory')
  .option('--typescript', 'Use TypeScript (default)')
  .option('--javascript', 'Use JavaScript')
  .option('--components', 'Include extra component library')
  .option('--premium', 'Include premium templates (requires authentication)')
  .option('--package-manager <manager>', 'Package manager to use (pnpm, npm, yarn)')
  .action(async (projectName?: string, options?: CliOptions) => {
    console.log(chalk.cyan.bold('\n🎬 FrameCraft Project Setup\n'))

    // Get project name
    let targetDir = projectName
    if (!targetDir) {
      const { name } = await inquirer.prompt([
        {
          type: 'input',
          name: 'name',
          message: 'Project name:',
          default: 'my-framecraft-project',
          validate: (input: string) => {
            if (/^[a-z0-9-]+$/.test(input)) return true
            return 'Project name must be lowercase alphanumeric with hyphens only'
          },
        },
      ])
      targetDir = name
    }

    const projectPath = path.resolve(process.cwd(), targetDir)

    // Check if directory exists
    if (fs.existsSync(projectPath)) {
      const { overwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: `Directory ${targetDir} already exists. Overwrite?`,
          default: false,
        },
      ])

      if (!overwrite) {
        console.log(chalk.yellow('Aborted.'))
        process.exit(0)
      }

      fs.removeSync(projectPath)
    }

    // Interactive prompts if options not provided
    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'language',
        message: 'Language:',
        choices: ['TypeScript', 'JavaScript'],
        default: 'TypeScript',
        when: !options?.typescript && !options?.javascript,
      },
      {
        type: 'confirm',
        name: 'components',
        message: 'Include extra component library?',
        default: false,
        when: options?.components === undefined,
      },
      {
        type: 'confirm',
        name: 'premium',
        message: 'Include premium templates? (requires authentication)',
        default: false,
        when: options?.premium === undefined,
      },
      {
        type: 'list',
        name: 'packageManager',
        message: 'Package manager:',
        choices: ['pnpm', 'npm', 'yarn'],
        default: 'pnpm',
        when: !options?.packageManager,
      },
    ])

    const config = {
      projectName: targetDir,
      projectPath,
      typescript: options?.typescript ?? answers.language === 'TypeScript',
      components: options?.components ?? answers.components,
      premium: options?.premium ?? answers.premium,
      packageManager: options?.packageManager ?? answers.packageManager,
    }

    console.log(chalk.cyan('\n📦 Installing FrameCraft...\n'))

    // Install base template
    const spinner = ora('Setting up base project').start()
    try {
      await installBase(config)
      spinner.succeed('Base project installed')
    } catch (error) {
      spinner.fail('Failed to install base project')
      console.error(error)
      process.exit(1)
    }

    // Install TypeScript config if needed
    if (config.typescript) {
      const tsSpinner = ora('Configuring TypeScript').start()
      try {
        await installTypescript(config)
        tsSpinner.succeed('TypeScript configured')
      } catch (error) {
        tsSpinner.fail('Failed to configure TypeScript')
        console.error(error)
      }
    }

    // Install extra components if requested
    if (config.components) {
      const compSpinner = ora('Installing component library').start()
      try {
        await installComponents(config)
        compSpinner.succeed('Component library installed')
      } catch (error) {
        compSpinner.fail('Failed to install component library')
        console.error(error)
      }
    }

    // Install premium templates if requested
    if (config.premium) {
      const premSpinner = ora('Installing premium templates').start()
      try {
        await installPremium(config)
        premSpinner.succeed('Premium templates installed')
      } catch (error) {
        premSpinner.fail('Failed to install premium templates')
        console.error(error)
      }
    }

    // Success message
    console.log(chalk.green.bold('\n✅ Project created successfully!\n'))
    console.log(chalk.cyan('Next steps:\n'))
    console.log(chalk.white(`  cd ${targetDir}`))
    console.log(chalk.white(`  ${config.packageManager} install`))
    console.log(chalk.white(`  ${config.packageManager} dev\n`))
    console.log(chalk.gray('📚 Documentation: https://framecraft.dev/docs'))
    console.log(chalk.gray('💬 Discord: https://framecraft.dev/discord\n'))
  })

program.parse(process.argv)
