# FrameCraft Project

A professional motion graphics framework built with Remotion and React.

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start the Visual Editor (Recommended)

Launch the custom FrameCraft visual editor:

```bash
pnpm dev
```

The editor will open at `http://localhost:5173` with a visual interface for:
- Creating and editing sequences
- Managing screens and scenes
- Previewing animations in real-time
- Adjusting timing and transitions

### 3. Alternative: Remotion Studio

If you prefer the Remotion Studio interface:

```bash
pnpm studio
```

Opens at `http://localhost:3000`.

### 4. Render Videos

```bash
pnpm render <composition-id> <output-path>
```

Example:
```bash
pnpm render IntroSequence output/intro.mp4
```

## Project Structure

```
├── src/
│   ├── brand/          # Design tokens and brand assets
│   ├── screens/        # UI screen components (dashboards, etc)
│   ├── sequences/      # Video sequences (each contains components)
│   │   ├── IntroSequence/
│   │   │   ├── IntroSequence.tsx
│   │   │   ├── index.ts
│   │   │   └── components/
│   │   ├── GreenhouseSequence/
│   │   └── MonetraSequence/
│   └── Root.tsx        # Composition registry
│
├── public/             # Static assets
└── node_modules/
    └── @framecraft/
        └── editor/     # Visual editor (installed via npm)
```

## Using the FrameCraft CLI

Add new components to your project:

```bash
# Add a new screen
pnpm framecraft add screen DashboardScreen

# Add a new scene
pnpm framecraft add scene IntroScene

# Add a new effect
pnpm framecraft add effect GlowEffect

# Add a new transition
pnpm framecraft add transition SlideTransition
```

## Development Workflow

1. **Visual Editing**: Use `pnpm dev` for the custom editor
2. **Code Editing**: Edit files in `src/sequences/` with your IDE
3. **Preview**: Both editors provide real-time preview
4. **Render**: Use `pnpm render` for final output

## Learn More

- [FrameCraft Documentation](https://framecraft.io/docs)
- [Remotion Documentation](https://remotion.dev)
- [FrameCraft Examples](https://framecraft.io/templates)
