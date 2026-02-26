# FrameCraft - Motion Design Framework

<div align="center">
  <img src="https://framecraft.dev/logo.png" alt="FrameCraft" width="200"/>
  <p><strong>Professional motion design framework for Remotion</strong></p>
  <p>
    <a href="https://www.npmjs.com/package/@framecraft/core"><img src="https://img.shields.io/npm/v/@framecraft/core" alt="npm version"></a>
    <a href="https://github.com/framecraft/framecraft/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@framecraft/core" alt="license"></a>
  </p>
</div>

---

## Overview

FrameCraft is a comprehensive monorepo containing:

- **[@framecraft/core](packages/core)** - Core components, effects, and transitions
- **[@framecraft/cli](packages/cli)** - CLI tools for scaffolding
- **[create-framecraft](packages/create-framecraft)** - Project scaffolding CLI
- **[Premium Templates](premium)** - Commercial templates (subscription-based)
- **[Web App](apps/web)** - Commercial website (coming soon)
- **[Documentation](apps/docs)** - Public documentation (coming soon)

## Quick Start

### Create a New Project

```bash
npx create-framecraft@latest my-project
cd my-project
pnpm install
pnpm dev
```

### Use in Existing Project

```bash
pnpm add @framecraft/core @framecraft/cli
```

## Packages

### @framecraft/core

Core motion design system with:
- 🎨 **Design tokens** - Consistent styling system
- 🎬 **Animations** - Spring-based motion primitives
- ✨ **Effects** - Visual effects (shimmer, vignette, etc.)
- 🔄 **Transitions** - Scene transitions
- 📦 **Components** - Pre-built UI components
- 📹 **Camera** - Camera movement system

### @framecraft/cli

CLI tools for:
- Adding new screens, scenes, effects, transitions
- Code generation with templates
- Project structure management

### create-framecraft

Scaffolding tool that creates:
- Base project with editor and examples
- TypeScript configuration
- Remotion setup
- Component library (optional)
- Premium templates (optional, requires subscription)

## Development

### Prerequisites

- Node.js 20+
- pnpm 10+

### Setup

```bash
git clone https://github.com/framecraft/framecraft.git
cd framecraft
pnpm install
```

### Build

```bash
# Build all public packages
pnpm build:packages

# Build specific package
pnpm --filter @framecraft/core build
```

### Development Workflow

```bash
# Watch mode for packages
pnpm --filter @framecraft/core dev

# Develop/test template base locally
cd packages/create-framecraft/templates/base
pnpm install
pnpm dev
```

## Publishing

We use [Changesets](https://github.com/changesets/changesets) for version management and publishing.

### Creating a Changeset

```bash
pnpm changeset
```

Follow the prompts to:
1. Select packages to version
2. Choose semver bump (major, minor, patch)
3. Write a summary of changes

### Publishing Flow

1. Create changeset: `pnpm changeset`
2. Commit changeset: `git add .changeset && git commit -m "chore: add changeset"`
3. Push to main: GitHub Actions will create a "Version Packages" PR
4. Merge PR: Packages are automatically published to npm

## Project Structure

```
framecraft/
├── packages/                    # Public packages (published to npm)
│   ├── core/                   # @framecraft/core
│   ├── cli/                    # @framecraft/cli
│   └── create-framecraft/      # create-framecraft
│       └── templates/base/     # Template base (editor + examples bundled)
│           ├── editor/         # Visual editor
│           └── src/            # Example sequences, screens, brand
├── apps/                        # Private applications
│   ├── web/                    # Commercial website (TODO)
│   └── docs/                   # Documentation site (TODO)
├── premium/                     # Premium templates (gated)
│   └── templates/
└── .github/workflows/           # CI/CD pipelines
```

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

### Development Guidelines

- Follow the [CLAUDE.md](CLAUDE.md) instructions for code style
- Use design tokens - never hardcode colors, fonts, or spacing
- Animate everything - no static elements
- Use the Camera component for all camera movements
- Write clear commit messages

## License

- **Open Source Packages** (`@framecraft/core`, `@framecraft/cli`, `create-framecraft`): MIT License
- **Premium Templates**: Commercial License (requires subscription)
- **Web App**: Proprietary

## Links

- 📚 [Documentation](https://framecraft.dev/docs)
- 🎥 [Examples](https://framecraft.dev/examples)
- 💬 [Discord](https://framecraft.dev/discord)
- 🐛 [Issue Tracker](https://github.com/framecraft/framecraft/issues)

---

<div align="center">
  <sub>Built with ❤️ by the FrameCraft team</sub>
</div>
