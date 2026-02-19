import fs from 'fs'
import path from 'path'
import Handlebars from 'handlebars'

const toPascal = (str: string) =>
  str
    .replace(/(^|[-_\s]+)(\w)/g, (_, __, c) => c.toUpperCase())
    .replace(/[-_\s]+/g, '')

export const addEffect = (rawName: string) => {
  const Name = toPascal(rawName)
  const targetDir = path.resolve(process.cwd(), 'src', 'effects')
  const targetFile = path.join(targetDir, `${Name}.tsx`)

  if (fs.existsSync(targetFile)) {
    console.error(`\u274C O arquivo ${targetFile} já existe. Abortando.`)
    process.exit(1)
  }

  const templatesDir = path.resolve(__dirname, '..', 'templates')
  const templateSrc = fs.readFileSync(path.join(templatesDir, 'effect.template.tsx.hbs'), 'utf-8')
  const compiled = Handlebars.compile(templateSrc)
  const content = compiled({ Name })

  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(targetFile, content, 'utf-8')

  console.log(`  \u2705 ${path.relative(process.cwd(), targetFile)}`)
  console.log(`\n\u2728 Effect "${Name}" criado em src/effects/${Name}.tsx`)
}
