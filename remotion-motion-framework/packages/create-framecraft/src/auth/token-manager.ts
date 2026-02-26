import fs from 'fs-extra'
import path from 'path'
import os from 'os'
import inquirer from 'inquirer'
import chalk from 'chalk'
import { verifyToken } from './api-client.js'

const TOKEN_FILE = path.join(os.homedir(), '.framecraft', 'auth.json')

export interface TokenData {
  token: string
  user: {
    id: string
    email: string
  }
  expiresAt: string
}

/**
 * Get stored authentication token
 */
export async function getToken(): Promise<string | null> {
  try {
    if (!fs.existsSync(TOKEN_FILE)) {
      return null
    }

    const data: TokenData = await fs.readJson(TOKEN_FILE)

    // Check if token is expired
    if (new Date(data.expiresAt) < new Date()) {
      console.log(chalk.yellow('⚠️  Token expired. Please login again.'))
      await removeToken()
      return null
    }

    return data.token
  } catch (error) {
    return null
  }
}

/**
 * Save authentication token
 */
export async function saveToken(token: string, user: any, expiresAt: string): Promise<void> {
  const tokenDir = path.dirname(TOKEN_FILE)

  // Ensure directory exists
  await fs.ensureDir(tokenDir)

  // Write token file
  await fs.writeJson(TOKEN_FILE, { token, user, expiresAt }, { spaces: 2 })

  // Set file permissions (chmod 600) - only owner can read/write
  await fs.chmod(TOKEN_FILE, 0o600)
}

/**
 * Remove stored token
 */
export async function removeToken(): Promise<void> {
  if (fs.existsSync(TOKEN_FILE)) {
    await fs.remove(TOKEN_FILE)
  }
}

/**
 * Prompt user for token and validate it
 */
export async function promptForToken(): Promise<string> {
  console.log(chalk.cyan('\n🔐 Premium templates require authentication\n'))
  console.log(chalk.white('Get your token at: https://framecraft.dev/dashboard/tokens\n'))

  const { token } = await inquirer.prompt([
    {
      type: 'password',
      name: 'token',
      message: 'Enter your FrameCraft token:',
      mask: '*',
      validate: (input: string) => {
        if (input.length > 0) return true
        return 'Token cannot be empty'
      },
    },
  ])

  // Verify token with API
  console.log(chalk.gray('Validating token...'))
  const result = await verifyToken(token)

  if (!result.valid) {
    throw new Error('Invalid token. Please check your token and try again.')
  }

  // Save token for future use
  await saveToken(token, result.user, result.expiresAt)
  console.log(chalk.green('✅ Token validated and saved\n'))

  return token
}

/**
 * Get valid token (from storage or prompt user)
 */
export async function ensureAuthenticated(): Promise<string> {
  let token = await getToken()

  if (!token) {
    token = await promptForToken()
  } else {
    // Verify existing token is still valid
    const result = await verifyToken(token)
    if (!result.valid) {
      console.log(chalk.yellow('⚠️  Stored token is invalid. Please login again.\n'))
      await removeToken()
      token = await promptForToken()
    }
  }

  return token
}
