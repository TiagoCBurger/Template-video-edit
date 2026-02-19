import fs from 'fs'
import path from 'path'
import Handlebars from 'handlebars'

const toKebab = (str: string) =>
  str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .toLowerCase()

const toPascal = (str: string) =>
  str
    .replace(/(^|[-_\s]+)(\w)/g, (_, __, c) => c.toUpperCase())
    .replace(/[-_\s]+/g, '')

export const addScreen = (rawName: string) => {
  const Name = toPascal(rawName)
  const name = toKebab(rawName)
  const targetDir = path.resolve(process.cwd(), 'src', 'screens', Name)

  if (fs.existsSync(targetDir)) {
    console.error(`\u274C A pasta ${targetDir} já existe. Abortando.`)
    process.exit(1)
  }

  const templatesDir = path.resolve(__dirname, '..', 'templates')
  const data = { Name, name }

  const files = [
    { template: 'screen.template.tsx.hbs', output: `${Name}.tsx` },
    { template: 'screen-css.template.css.hbs', output: `${Name}.css` },
    { template: 'screen-types.template.ts.hbs', output: 'types.ts' },
    { template: 'screen-index.template.ts.hbs', output: 'index.ts' },
  ]

  fs.mkdirSync(targetDir, { recursive: true })
  fs.mkdirSync(path.join(targetDir, 'components'), { recursive: true })

  for (const file of files) {
    const templateSrc = fs.readFileSync(path.join(templatesDir, file.template), 'utf-8')
    const compiled = Handlebars.compile(templateSrc)
    const content = compiled(data)
    const outputPath = path.join(targetDir, file.output)
    fs.writeFileSync(outputPath, content, 'utf-8')
    console.log(`  \u2705 ${path.relative(process.cwd(), outputPath)}`)
  }

  console.log(`\n\u2728 Screen "${Name}" criada em src/screens/${Name}/`)
}
