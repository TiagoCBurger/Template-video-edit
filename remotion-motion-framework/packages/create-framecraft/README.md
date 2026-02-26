# create-framecraft

Scaffolding CLI for FrameCraft projects.

## Usage

```bash
# With npm
npm create framecraft@latest my-project

# With pnpm
pnpm create framecraft my-project

# With yarn
yarn create framecraft my-project
```

## Options

```bash
create-framecraft [project-name] [options]

Options:
  --typescript          Use TypeScript (default)
  --javascript          Use JavaScript
  --components          Include extra component library
  --premium             Include premium templates (requires authentication)
  --package-manager     Package manager to use (pnpm, npm, yarn)
```

## Interactive Mode

If you don't provide options, the CLI will prompt you interactively:

```bash
npx create-framecraft@latest
```

## What's Included

The base template includes:

- **Editor**: Visual timeline editor for creating motion sequences
- **Examples**: Pre-built compositions and screens
- **Core**: FrameCraft core components, effects, and transitions
- **Configuration**: Ready-to-use Remotion config and TypeScript setup

## Premium Templates

Premium templates require a FrameCraft subscription. Get your token at:
https://framecraft.dev/dashboard/tokens

```bash
npx create-framecraft@latest my-project --premium
```

## Documentation

- [Documentation](https://framecraft.dev/docs)
- [API Reference](https://framecraft.dev/docs/api)
- [Examples](https://framecraft.dev/examples)

## License

MIT
