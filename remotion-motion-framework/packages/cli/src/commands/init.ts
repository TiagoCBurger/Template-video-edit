import fs from 'fs'
import path from 'path'

export const init = () => {
  const dirs = [
    'src/brand',
    'src/screens/_base',
    'src/compositions',
    'src/sequences',
  ]

  for (const dir of dirs) {
    const fullPath = path.resolve(process.cwd(), dir)
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true })
      console.log(`  \u2705 ${dir}/`)
    }
  }

  console.log('\n\u2728 Estrutura do projeto inicializada!')
}
