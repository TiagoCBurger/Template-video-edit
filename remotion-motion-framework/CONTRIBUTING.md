# Contributing to FrameCraft

Thank you for your interest in contributing to FrameCraft! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Be respectful, inclusive, and constructive.

## How to Contribute

### Reporting Issues

- Use the [issue tracker](https://github.com/framecraft/framecraft/issues)
- Check if the issue already exists before creating a new one
- Provide a clear title and description
- Include steps to reproduce (for bugs)
- Add relevant labels

### Suggesting Features

- Open an issue with the "feature request" label
- Describe the use case and expected behavior
- Explain why this would be valuable to FrameCraft users

### Contributing Code

1. **Fork the repository**
2. **Create a branch** for your feature/fix: `git checkout -b feature/my-feature`
3. **Make your changes** following our coding guidelines
4. **Add tests** if applicable
5. **Create a changeset**: `pnpm changeset`
6. **Commit your changes** with a clear message
7. **Push to your fork**
8. **Open a Pull Request**

## Development Setup

### Prerequisites

- Node.js 20+
- pnpm 10+
- Git

### Setup

```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/framecraft.git
cd framecraft

# Add upstream remote
git remote add upstream https://github.com/framecraft/framecraft.git

# Install dependencies
pnpm install

# Build packages
pnpm build:packages
```

### Development Workflow

```bash
# Watch mode for package development
pnpm --filter @framecraft/core dev

# Develop/test template base
cd packages/create-framecraft/templates/base
pnpm install
pnpm dev

# Run linter
pnpm format:check

# Fix formatting
pnpm format
```

## Coding Guidelines

### Follow CLAUDE.md Rules

Read [CLAUDE.md](CLAUDE.md) for detailed coding guidelines. Key points:

- **Never hardcode** colors, fonts, or spacing - use design tokens
- **Always animate** - no static elements appearing "from nowhere"
- **Use Camera component** for all camera movements
- **CSS scoping** - use namespaced CSS for screens and components
- **TypeScript** - all code must be properly typed (no `any`)

### Commit Messages

Use conventional commit format:

```
<type>(<scope>): <description>

[optional body]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(core): add ChromaticAberration effect
fix(cli): resolve template path on Windows
docs(readme): update installation instructions
```

### Creating Changesets

Every PR that affects public packages must include a changeset:

```bash
pnpm changeset
```

Select:
- **Packages** that changed
- **Version bump type** (major, minor, patch)
- **Description** of changes (will appear in CHANGELOG)

Example changeset:
```markdown
---
"@framecraft/core": minor
---

Add ChromaticAberration effect for retro visual styling
```

## Pull Request Process

1. **Update documentation** if you changed APIs
2. **Add tests** for new features
3. **Ensure CI passes** (linting, type-checking, build)
4. **Include a changeset** for package changes
5. **Request review** from maintainers
6. **Address feedback** promptly

### PR Checklist

- [ ] Code follows CLAUDE.md guidelines
- [ ] No hardcoded values (colors, fonts, spacing)
- [ ] All elements are animated
- [ ] TypeScript types are correct
- [ ] Changeset created (if applicable)
- [ ] Documentation updated
- [ ] CI passes

## Project Structure

### Public Packages (`packages/`)

These are published to npm and must maintain backward compatibility:

- `@framecraft/core` - Core library
- `@framecraft/cli` - CLI tools
- `create-framecraft` - Scaffolding CLI

Changes require:
- Changesets for version tracking
- Documentation updates
- Tests (when applicable)

### Template Base & Private Code

- `packages/create-framecraft/templates/base/` - Template base (editor + examples)
  - Development happens here
  - Changes automatically bundled in CLI
- `premium/` - Premium templates (business team approval required)

## Areas for Contribution

### Good First Issues

Look for issues labeled `good first issue` - these are beginner-friendly.

### High-Impact Areas

- **New Components**: Add reusable components to `packages/core/src/components/`
- **Effects**: Add visual effects to `packages/core/src/effects/`
- **Transitions**: Add scene transitions to `packages/core/src/transitions/`
- **Documentation**: Improve docs, add examples
- **Bug Fixes**: Fix reported issues

### Community

- **Templates**: Create example templates (can be featured)
- **Tutorials**: Write blog posts or tutorials
- **Showcase**: Share projects built with FrameCraft

## Review Process

1. Maintainer reviews code and provides feedback
2. You address feedback and push updates
3. Maintainer approves PR
4. PR is merged to main
5. Changesets bot creates "Version Packages" PR
6. Maintainer merges version PR → packages published to npm

## Questions?

- Open a [GitHub Discussion](https://github.com/framecraft/framecraft/discussions)
- Join our [Discord](https://framecraft.dev/discord)
- Check the [FAQ](https://framecraft.dev/docs/faq)

---

Thank you for contributing to FrameCraft! 🎬
