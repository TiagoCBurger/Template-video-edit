# @framecraft/editor

Visual editor for FrameCraft motion graphics projects.

## Installation

```bash
npm install @framecraft/editor
# or
pnpm add @framecraft/editor
# or
yarn add @framecraft/editor
```

## Usage

The editor is automatically installed when you create a project with `create-framecraft`.

### Starting the editor

```bash
pnpm dev
# or
npx framecraft-editor
```

This will start the visual editor at `http://localhost:3100/`.

## Features

- 🎬 Visual timeline editor
- 📦 Component library browser
- 🎨 Live preview with Remotion Player
- 💾 Save and load projects
- 🔄 Hot module replacement
- 📝 TypeScript support

## Requirements

- Node.js 18+
- A FrameCraft project with `@framecraft/core` installed

## Development

This package is part of the FrameCraft monorepo. For development:

```bash
# In the monorepo root
pnpm install
pnpm --filter @framecraft/editor dev
```

## License

MIT
