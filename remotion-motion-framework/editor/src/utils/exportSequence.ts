import type { SequenceProject } from '../types'
import { compositionRegistry } from '../registry'

const IMPORT_PATHS: Record<string, string> = {
  TitleScene: '../compositions/TitleScene',
  FlickerText: '../compositions/FlickerText',
  LetterRevealText: '../compositions/LetterRevealText',
  FarmFlickerText: '../compositions/FarmFlickerText',
  GreenhouseReveal: '../compositions/GreenhouseReveal',
  DataPulseText: '../compositions/DataPulseText',
  ActivityCloseup: '../compositions/ActivityCloseup',
  CriticalAlertCloseup: '../compositions/CriticalAlertCloseup',
  SmartWalletCloseup: '../compositions/SmartWalletCloseup',
  RevenueChartCloseup: '../compositions/RevenueChartCloseup',
  CreditCardCloseup: '../compositions/CreditCardCloseup',
  StatCardsCloseup: '../compositions/StatCardsCloseup',
  GreenhouseDashboard: '../screens/GreenhouseDashboard',
  MonetraDashboard: '../screens/MonetraDashboard',
  MonetraSequence: '../sequences/MonetraSequence',
  ExampleSequence: '../sequences/ExampleSequence',
  FinanceSequence: '../sequences/FinanceSequence',
  Finance: '../sequences/Finance',
  FinanceV2: '../sequences/FinanceV2',
}

function toPascalCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('')
}

export function generateSequenceCode(project: SequenceProject): string {
  const sorted = [...project.clips].sort((a, b) => a.startFrame - b.startFrame)
  const componentName = toPascalCase(project.name) || 'MySequence'

  // Collect unique composition IDs
  const usedIds = [...new Set(sorted.map((c) => c.compositionId))]

  // Build imports
  const imports = usedIds
    .map((id) => {
      const importPath = IMPORT_PATHS[id]
      if (importPath) {
        return `import { ${id} } from '${importPath}'`
      }
      return `// TODO: import { ${id} } from '...'`
    })
    .join('\n')

  // Build sequences using absolute positioning (matches timeline exactly)
  // When trimStartFrames > 0, wrap the component in an inner Sequence
  // with negative `from` to skip the first N frames of the composition.
  const sequences = sorted
    .map((clip) => {
      const entry = compositionRegistry[clip.compositionId]
      const tag = clip.compositionId
      const label = entry?.displayName || clip.name
      const trim = clip.trimStartFrames || 0

      if (trim > 0) {
        return [
          `        {/* ${label} (trimmed ${trim}f) */}`,
          `        <Sequence from={${clip.startFrame}} durationInFrames={${clip.durationInFrames}}>`,
          `          <Sequence from={${-trim}}>`,
          `            <${tag} />`,
          `          </Sequence>`,
          `        </Sequence>`,
        ].join('\n')
      }

      return [
        `        {/* ${label} */}`,
        `        <Sequence from={${clip.startFrame}} durationInFrames={${clip.durationInFrames}}>`,
        `          <${tag} />`,
        `        </Sequence>`,
      ].join('\n')
    })
    .join('\n\n')

  return `import React from 'react'
import { AbsoluteFill, Sequence } from 'remotion'
${imports}

export const ${componentName}: React.FC = () => {
  return (
    <AbsoluteFill>
${sequences}
    </AbsoluteFill>
  )
}
`
}

export function getSequenceFileName(project: SequenceProject): string {
  return toPascalCase(project.name) || 'MySequence'
}

export async function saveSequenceToDisk(
  project: SequenceProject,
): Promise<{ ok: boolean; filePath?: string; error?: string }> {
  const code = generateSequenceCode(project)
  const fileName = getSequenceFileName(project)

  try {
    const res = await fetch('/api/save-sequence', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName, code }),
    })
    const data = await res.json()
    if (!res.ok) {
      return { ok: false, error: data.error || 'Failed to save' }
    }
    return { ok: true, filePath: data.filePath }
  } catch (err) {
    return { ok: false, error: String(err) }
  }
}

export function downloadSequenceFile(project: SequenceProject) {
  const code = generateSequenceCode(project)
  const name = getSequenceFileName(project)
  const blob = new Blob([code], { type: 'text/typescript' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name}.tsx`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
