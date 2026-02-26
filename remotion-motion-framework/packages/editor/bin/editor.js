#!/usr/bin/env node

import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Editor package root (node_modules/@framecraft/editor)
const editorRoot = resolve(__dirname, '..')
// User's project root
const projectRoot = process.cwd()

console.log('🎬 Starting FrameCraft Editor...')
console.log(`   Project: ${projectRoot}`)

// Use vite from editor's own node_modules
const viteBin = resolve(editorRoot, 'node_modules', '.bin', 'vite')

// Start Vite dev server from editor directory
// The vite.config.ts will read FRAMECRAFT_PROJECT_ROOT to know where the user's project is
const vite = spawn(viteBin, [], {
  cwd: editorRoot,
  stdio: 'inherit',
  env: {
    ...process.env,
    FRAMECRAFT_PROJECT_ROOT: projectRoot,
  },
})

vite.on('error', (err) => {
  console.error('❌ Failed to start FrameCraft Editor:', err)
  process.exit(1)
})

vite.on('close', (code) => {
  process.exit(code || 0)
})
