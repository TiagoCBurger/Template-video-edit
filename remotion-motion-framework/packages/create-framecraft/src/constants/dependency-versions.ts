/**
 * Centralized dependency version map
 * Update these versions when releasing new versions of FrameCraft packages
 */

export const DEPENDENCY_VERSIONS = {
  framecraft: {
    core: '^0.1.0',
    editor: '^0.1.0',
    cli: '^0.1.0',
  },
  remotion: {
    remotion: '^4.0.257',
    player: '^4.0.257',
    cli: '^4.0.257',
  },
  react: {
    react: '^18.3.1',
    reactDom: '^18.3.1',
  },
  dev: {
    typescript: '^5.7.2',
    typesReact: '^18.3.18',
    typesNode: '^20.0.0',
  },
} as const

export const PACKAGE_MANAGER_COMMANDS = {
  pnpm: {
    install: 'pnpm install',
    add: 'pnpm add',
    addDev: 'pnpm add -D',
    run: 'pnpm',
  },
  npm: {
    install: 'npm install',
    add: 'npm install',
    addDev: 'npm install --save-dev',
    run: 'npm run',
  },
  yarn: {
    install: 'yarn',
    add: 'yarn add',
    addDev: 'yarn add -D',
    run: 'yarn',
  },
} as const
