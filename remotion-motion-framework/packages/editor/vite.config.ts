import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// When installed via npm, use FRAMECRAFT_PROJECT_ROOT env var
// Otherwise, use parent directory (for development)
const root = process.env.FRAMECRAFT_PROJECT_ROOT || path.resolve(__dirname, '..')

function readBody(req: import('http').IncomingMessage): Promise<string> {
  return new Promise((resolve) => {
    let body = ''
    req.on('data', (chunk: Buffer) => {
      body += chunk.toString()
    })
    req.on('end', () => resolve(body))
  })
}

function jsonResponse(
  res: import('http').ServerResponse,
  status: number,
  data: unknown,
) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(data))
}

/** Scan a directory for .tsx files (non-recursive for compositions/sequences, recursive for screens) */
function listTsxFiles(dir: string, recursive = false): string[] {
  if (!fs.existsSync(dir)) return []
  const results: string[] = []

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.tsx') && !entry.name.startsWith('.')) {
      results.push(entry.name)
    }
    if (recursive && entry.isDirectory() && !entry.name.startsWith('.')) {
      // For screen folders, find the main .tsx file
      const subDir = path.join(dir, entry.name)
      const subFiles = fs.readdirSync(subDir).filter(
        (f) => f.endsWith('.tsx') && !f.startsWith('.'),
      )
      // Use the folder name as the entry, list main file
      const mainFile = subFiles.find(
        (f) => f.replace('.tsx', '') === entry.name,
      )
      if (mainFile) {
        results.push(`${entry.name}/${mainFile}`)
      } else if (subFiles.length > 0) {
        results.push(`${entry.name}/${subFiles[0]}`)
      }
    }
  }
  return results.sort()
}

/** List .project.json files in sequences directory */
function listProjectFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.project.json'))
    .sort()
}

function editorApiPlugin(): Plugin {
  return {
    name: 'editor-api',
    configureServer(server) {
      // GET /api/src-files - List all source files organized by directory
      server.middlewares.use('/api/src-files', (req, res) => {
        if (req.method !== 'GET') {
          jsonResponse(res, 405, { error: 'Method not allowed' })
          return
        }

        try {
          const srcDir = path.resolve(root, 'src')
          const compositions = listTsxFiles(
            path.join(srcDir, 'compositions'),
          )
          const screens = listTsxFiles(
            path.join(srcDir, 'screens'),
            true,
          )
          const sequences = listTsxFiles(
            path.join(srcDir, 'sequences'),
          )
          const projects = listProjectFiles(
            path.join(srcDir, 'sequences'),
          )

          jsonResponse(res, 200, {
            compositions,
            screens,
            sequences,
            projects,
          })
        } catch {
          jsonResponse(res, 500, { error: 'Failed to list files' })
        }
      })

      // POST /api/save-project - Save project JSON to disk
      server.middlewares.use('/api/save-project', async (req, res) => {
        if (req.method !== 'POST') {
          jsonResponse(res, 405, { error: 'Method not allowed' })
          return
        }

        try {
          const body = await readBody(req)
          const { fileName, project } = JSON.parse(body)
          if (!fileName || !project) {
            jsonResponse(res, 400, { error: 'Missing fileName or project' })
            return
          }

          const safe = fileName.replace(/[^a-zA-Z0-9_-]/g, '')
          if (!safe) {
            jsonResponse(res, 400, { error: 'Invalid file name' })
            return
          }

          const sequencesDir = path.resolve(root, 'src/sequences')
          if (!fs.existsSync(sequencesDir)) {
            fs.mkdirSync(sequencesDir, { recursive: true })
          }

          const filePath = path.join(sequencesDir, `${safe}.project.json`)
          fs.writeFileSync(filePath, JSON.stringify(project, null, 2), 'utf-8')

          jsonResponse(res, 200, {
            ok: true,
            filePath: `src/sequences/${safe}.project.json`,
          })
        } catch {
          jsonResponse(res, 500, { error: 'Server error' })
        }
      })

      // GET /api/load-project?name=FileName - Load a project JSON from disk
      server.middlewares.use('/api/load-project', (req, res) => {
        if (req.method !== 'GET') {
          jsonResponse(res, 405, { error: 'Method not allowed' })
          return
        }

        try {
          const url = new URL(req.url || '', 'http://localhost')
          const name = url.searchParams.get('name')
          if (!name) {
            jsonResponse(res, 400, { error: 'Missing name parameter' })
            return
          }

          const safe = name.replace(/[^a-zA-Z0-9_-]/g, '')
          const filePath = path.resolve(
            root,
            `src/sequences/${safe}.project.json`,
          )

          if (!fs.existsSync(filePath)) {
            jsonResponse(res, 404, { error: 'Project not found' })
            return
          }

          const content = fs.readFileSync(filePath, 'utf-8')
          const project = JSON.parse(content)
          jsonResponse(res, 200, project)
        } catch {
          jsonResponse(res, 500, { error: 'Server error' })
        }
      })

      // GET /api/projects - Load all project JSONs from disk
      server.middlewares.use('/api/projects', (req, res) => {
        if (req.method !== 'GET') {
          jsonResponse(res, 405, { error: 'Method not allowed' })
          return
        }

        try {
          const sequencesDir = path.resolve(root, 'src/sequences')
          const projectFiles = listProjectFiles(sequencesDir)
          const projects = projectFiles.map((f) => {
            const content = fs.readFileSync(
              path.join(sequencesDir, f),
              'utf-8',
            )
            return JSON.parse(content)
          })
          jsonResponse(res, 200, { projects })
        } catch {
          jsonResponse(res, 500, { error: 'Server error' })
        }
      })

      // DELETE /api/delete-project - Delete project files from disk
      server.middlewares.use('/api/delete-project', async (req, res) => {
        if (req.method !== 'POST') {
          jsonResponse(res, 405, { error: 'Use POST with body' })
          return
        }

        try {
          const body = await readBody(req)
          const { fileName } = JSON.parse(body)
          if (!fileName) {
            jsonResponse(res, 400, { error: 'Missing fileName' })
            return
          }

          const safe = fileName.replace(/[^a-zA-Z0-9_-]/g, '')
          const sequencesDir = path.resolve(root, 'src/sequences')

          // Delete both .project.json and .tsx
          const projectPath = path.join(sequencesDir, `${safe}.project.json`)
          const codePath = path.join(sequencesDir, `${safe}.tsx`)

          if (fs.existsSync(projectPath)) fs.unlinkSync(projectPath)
          if (fs.existsSync(codePath)) fs.unlinkSync(codePath)

          jsonResponse(res, 200, { ok: true })
        } catch {
          jsonResponse(res, 500, { error: 'Server error' })
        }
      })

      // POST /api/save-sequence - Save generated TSX code to disk (existing)
      server.middlewares.use('/api/save-sequence', async (req, res) => {
        if (req.method !== 'POST') {
          jsonResponse(res, 405, { error: 'Method not allowed' })
          return
        }

        try {
          const body = await readBody(req)
          const { fileName, code } = JSON.parse(body)
          if (!fileName || !code) {
            jsonResponse(res, 400, { error: 'Missing fileName or code' })
            return
          }

          const safe = fileName.replace(/[^a-zA-Z0-9_-]/g, '')
          if (!safe) {
            jsonResponse(res, 400, { error: 'Invalid file name' })
            return
          }

          const sequencesDir = path.resolve(root, 'src/sequences')
          if (!fs.existsSync(sequencesDir)) {
            fs.mkdirSync(sequencesDir, { recursive: true })
          }

          const filePath = path.join(sequencesDir, `${safe}.tsx`)
          fs.writeFileSync(filePath, code, 'utf-8')

          jsonResponse(res, 200, {
            ok: true,
            filePath: `src/sequences/${safe}.tsx`,
          })
        } catch {
          jsonResponse(res, 500, { error: 'Server error' })
        }
      })

      // GET /api/read-file?path=... - Read a source file's content
      server.middlewares.use('/api/read-file', (req, res) => {
        if (req.method !== 'GET') {
          jsonResponse(res, 405, { error: 'Method not allowed' })
          return
        }

        try {
          const url = new URL(req.url || '', 'http://localhost')
          const filePath = url.searchParams.get('path')
          if (!filePath) {
            jsonResponse(res, 400, { error: 'Missing path parameter' })
            return
          }

          // Only allow reading from src/
          if (!filePath.startsWith('src/')) {
            jsonResponse(res, 403, { error: 'Can only read from src/' })
            return
          }

          const fullPath = path.resolve(root, filePath)
          if (!fs.existsSync(fullPath)) {
            jsonResponse(res, 404, { error: 'File not found' })
            return
          }

          const content = fs.readFileSync(fullPath, 'utf-8')
          jsonResponse(res, 200, { content, path: filePath })
        } catch {
          jsonResponse(res, 500, { error: 'Server error' })
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), editorApiPlugin()],
  root: __dirname,
  publicDir: path.resolve(root, 'public'),
  resolve: {
    alias: {
      '@brand': path.resolve(root, 'src/brand'),
      '@screens': path.resolve(root, 'src/screens'),
      '@sequences': path.resolve(root, 'src/sequences'),
      // Dedupe React to avoid multiple instances
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
      remotion: path.resolve(__dirname, 'node_modules/remotion'),
    },
  },
  server: {
    port: 3100,
    fs: {
      allow: [root, __dirname],
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'remotion', '@remotion/player'],
  },
})
