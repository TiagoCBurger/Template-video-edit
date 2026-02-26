# Motion Design Framework — Instruções para Claude Code

Você está trabalhando em um **Remotion Motion Design Framework** profissional.
Leia e siga TODAS as regras abaixo antes de criar ou modificar qualquer arquivo.

---

## Arquitetura

Este é um monorepo com estrutura híbrida (open-source + comercial):

### Pacotes Públicos (npm)
- `packages/core` — engine do sistema, exportado como `@framecraft/core`
- `packages/cli` — CLI de scaffolding, exportado como `@framecraft/cli`
- `packages/create-framecraft` — CLI de criação de projetos (tipo create-t3-app)

### Template Base (desenvolvimento)
- `packages/create-framecraft/templates/base/` — template completo bundled no CLI
  - `editor/` — editor visual incluído no template
  - `src/` — exemplos de sequences, screens e brand
  - Estrutura: `brand/`, `screens/`, `sequences/`
  - Cada sequence contém seus próprios componentes em `sequences/{Nome}/components/`
  - **Desenvolvimento acontece aqui** — mudanças são automaticamente incluídas no CLI

---

## Regras de Design System

### Tokens
- **NUNCA** use valores de cor, fonte, espaçamento ou radius hardcoded em componentes do `packages/core`
- **SEMPRE** use `tokens.color.X`, `tokens.font.X`, etc. de `@motion/core`
- Os tokens são CSS Variables — os valores reais ficam em `src/brand/tokens.ts`
- Para animações com `interpolate()`, use os valores numéricos de `tokens.motion.*`

### CSS
- Componentes do `core` usam CSS Modules ou CSS com namespace BEM: `.component-name__element`
- Screens em `src/screens/` usam namespace `.{nome-kebab}-screen` e `.{nome-kebab}-screen__{elemento}`
- **NUNCA** use Tailwind. **NUNCA** use inline styles com valores hardcoded de cores/fontes
- CSS Variables do brand são injetadas via `<InjectTheme vars={brandTokens}>` no Root

### Regra obrigatória: Propriedades de estilo via CSS Tokens

**TODA propriedade visual DEVE usar tokens.** Ao editar qualquer propriedade de estilo — seja em CSS, inline styles ou JSX — use EXCLUSIVAMENTE os tokens do sistema. Nunca insira valores literais.

#### Cores
```css
/* Correto */
color: var(--color-on-surface);
background: var(--color-surface);
border-color: var(--color-border);

/* Errado */
color: #f8fafc;
background: rgb(15, 23, 42);
border-color: rgba(255,255,255,0.08);
```

Tokens disponíveis: `--color-brand`, `--color-brand-light`, `--color-brand-dark`, `--color-surface`, `--color-surface-elevated`, `--color-on-surface`, `--color-on-surface-muted`, `--color-accent`, `--color-border`, `--color-overlay`

#### Tipografia
```css
/* Correto */
font-family: var(--font-display);
font-size: var(--font-size-lg);

/* Errado */
font-family: "Inter", sans-serif;
font-size: 20px;
```

Tokens disponíveis: `--font-display`, `--font-body`, `--font-mono` | `--font-size-xs` a `--font-size-4xl`

#### Espaçamento
```css
/* Correto */
padding: var(--spacing-md);
gap: var(--spacing-sm);
margin-bottom: var(--spacing-lg);

/* Errado */
padding: 16px;
gap: 8px;
margin-bottom: 24px;
```

Tokens disponíveis: `--spacing-xs` (4px), `--spacing-sm` (8px), `--spacing-md` (16px), `--spacing-lg` (24px), `--spacing-xl` (40px), `--spacing-2xl` (64px)

#### Border Radius
```css
/* Correto */
border-radius: var(--radius-md);

/* Errado */
border-radius: 8px;
```

Tokens disponíveis: `--radius-sm` (4px), `--radius-md` (8px), `--radius-lg` (12px), `--radius-xl` (20px), `--radius-full` (9999px)

#### Em TypeScript/JSX (inline styles)
```tsx
/* Correto */
import { tokens } from '@motion/core'

<div style={{ color: tokens.color.brand, padding: tokens.spacing.md }}>

/* Errado */
<div style={{ color: '#6366f1', padding: '16px' }}>
```

#### Duração de animações
```tsx
/* Correto */
const delay = tokens.motion.durationFast;  // 8 frames
const duration = tokens.motion.durationNormal; // 15 frames

/* Errado */
const delay = 8;
const duration = 15;
```

**Se o token necessário não existir**, crie um novo token em `packages/core/src/design-system/tokens.ts` e o valor correspondente em `src/brand/tokens.ts` — nunca use o valor diretamente.

---

## Regras de Animação

- Use sempre `useCurrentFrame()` e `useVideoConfig()` do Remotion
- Para animações físicas: use `spring()` com as configs de `springs.*` de `@motion/core`
- Para interpolações: use `interpolate()` com `extrapolateLeft/Right: 'clamp'`
- Para curvas customizadas: use `easings.*` de `@motion/core`
- **NUNCA** use `setTimeout`, `setInterval` ou CSS animations/transitions — tudo via frame

### Regra obrigatória: Todo elemento de tela DEVE ser animado

**TODOS os elementos visíveis de uma Screen ou composição DEVEM ter animação de entrada.** Nenhum elemento deve aparecer estático "do nada" — cada um precisa de uma transição de entrada (fade, slide, scale, spring, etc.).

Ao criar ou modificar uma Screen:
- **Cards, textos, ícones, badges, linhas** — todos devem entrar com animação (ex: `useSlideUp`, `useScaleIn`, `spring()`)
- **Stagger** os delays entre elementos irmãos (ex: cards em sequência com 4-8 frames entre cada)
- **Hierarquia de profundidade** — elementos de container entram primeiro, conteúdo interno depois
- Use os hooks de animação existentes em `components/hooks.ts` ou crie novos seguindo o padrão
- A prop `isStatic` desabilita as animações apenas para uso interno em closeup scenes — mas a Screen principal SEMPRE deve animar

```tsx
/* Correto — todo elemento tem animação de entrada */
const cardAnim = useSlideUp(20, 3)
const titleAnim = useSlideDown(10, 2)
const badgeAnim = useScaleIn(30, 4)

/* Errado — elemento aparece sem animação */
<div>Static content with no animation</div>
```

---

## Regras de Camera

### Componente Camera
- **SEMPRE** use o componente `<Camera>` de `@motion/core` para qualquer movimento de camera
- **NUNCA** aplique transforms de camera (translate, scale, rotate) diretamente em Screens ou composicoes
- O `<Camera>` deve ser o **wrapper direto** do conteudo da cena, dentro do `<AbsoluteFill>`
- O `<Camera>` ja resolve overflow — nao adicione `overflow: hidden` nos filhos por conta disso

### Overscan (evitar corte)
- Sempre que usar zoom > 1, passe a prop `overscan` para evitar corte nas bordas
- Regra pratica: `overscan = (zoom - 1) * largura * 0.6`
- Exemplo para zoom ate 1.5 em 1920px: `overscan={200}`

```tsx
// Correto
<Camera zoom={zoom} overscan={200}>
  <DashboardScreen />
</Camera>

// Errado — vai cortar nas bordas
<Camera zoom={zoom}>
  <DashboardScreen />
</Camera>
```

### Hooks de movimento
Use sempre os hooks padronizados de `@motion/core`. Nunca calcule movimentos de camera inline:

| Hook | Quando usar |
|---|---|
| `useKenBurns` | Zoom lento + pan. Ideal para slides de apresentacao |
| `useZoomIn` | Revelar um detalhe com foco dramatico |
| `useZoomOut` | Revelar o contexto apos mostrar detalhe |
| `usePan` | Mover entre secoes de uma tela larga |
| `useCameraShake` | Impacto, erro, atencao |
| `combineCameraMoves` | Combinar dois ou mais movimentos |

### Padrao de uso na cena

```tsx
import { Camera, useKenBurns, useCameraShake, combineCameraMoves } from '@motion/core'

export const MinhaScene: React.FC = () => {
  const kenBurns = useKenBurns({ intensity: 0.8 })
  const shake    = useCameraShake({ from: 45, duration: 12, intensity: 6 })
  const camera   = combineCameraMoves(kenBurns, shake)

  return (
    <AbsoluteFill style={{ background: tokens.color.surface }}>
      <Camera {...camera} overscan={150}>
        <DashboardScreen />
      </Camera>
    </AbsoluteFill>
  )
}
```

### O que NUNCA fazer

```tsx
// Errado — Transform direto na Screen
<DashboardScreen style={{ transform: `scale(${zoom})` }} />

// Errado — Transform no AbsoluteFill
<AbsoluteFill style={{ transform: `translateX(${x}px)` }}>

// Errado — Zoom sem overscan (vai cortar)
<Camera zoom={1.4}>
  <Screen />
</Camera>

// Errado — Calcular movimento inline na cena
const x = Math.sin(frame) * 10  // use useCameraShake
const zoom = frame / 30         // use useZoomIn ou interpolate com clamp
```

---

## Regras de Screens

Quando criar ou adaptar uma Screen:

1. **Destino:** `src/screens/{NomeDaTela}/`
2. **Arquivos obrigatórios:** `index.ts`, `{NomeDaTela}.tsx`, `{NomeDaTela}.css`, `types.ts`
3. **Subcomponentes** ficam em `src/screens/{NomeDaTela}/components/`
4. **Estilo:** CSS scoped com namespace `.{nome-kebab}-screen`
5. **Tokens:** use `var(--color-brand)` etc. no CSS — nunca valores fixos
6. **Props:** sempre tipar com `{NomeDaTela}Props`
7. **Wireframe configurável:** a Screen deve ser um wireframe — estrutura e animações prontas, mas **todo conteúdo textual deve vir via props** com defaults genéricos (ex: `"Card Title"`, `"Description text"`, `"Value"`). Isso permite trocar o conteúdo facilmente sem alterar a estrutura.
8. **Props de dados:** defina um tipo `{NomeDaTela}Data` com toda a informação textual/dados da tela, e exporte um objeto `DEFAULT_{NOME}_DATA` com valores wireframe. O componente principal recebe `data?: Partial<{NomeDaTela}Data>` e faz merge com os defaults.

Ao adaptar uma tela de outro projeto (Tailwind, inline styles, etc.):
- Extraia a estrutura e lógica visual
- Substitua todas as classes/valores por tokens do sistema
- **Substitua todo conteúdo hardcoded por props** com defaults wireframe
- Separe em subcomponentes se houver seções distintas (header, sidebar, cards, etc.)

---

## Regras de Sequences

**Estrutura organizacional:** Sequences são a unidade principal de organização. Cada sequence agrupa componentes relacionados dentro de sua própria pasta.

### Estrutura de Pastas

```
src/
├── brand/              # Design tokens e tema
├── screens/            # Telas completas (dashboards, páginas)
└── sequences/          # Sequências de vídeo
    ├── IntroSequence/
    │   ├── IntroSequence.tsx      # Arquivo principal da sequence
    │   ├── index.ts               # Exports
    │   └── components/            # Componentes desta sequence
    │       ├── TitleScene.tsx
    │       ├── FlickerText.tsx
    │       └── LetterRevealText.tsx
    ├── GreenhouseSequence/
    │   ├── GreenhouseSequence.tsx
    │   ├── index.ts
    │   └── components/
    │       ├── GreenhouseReveal.tsx
    │       └── FarmFlickerText.tsx
    └── MonetraSequence/
        ├── MonetraSequence.tsx
        ├── index.ts
        └── components/
            ├── RevenueChartCloseup.tsx
            └── StatCardsCloseup.tsx
```

### Regras para Sequences

1. **Arquivo principal da sequence** (`{Nome}Sequence.tsx`):
   - Usa `<AbsoluteFill>` como wrapper raiz
   - Organiza componentes com `<Series>` ou `<Sequence>`
   - Define o timing e transições entre componentes
   - Use `<InjectTheme>` se não estiver no Root

2. **Componentes da sequence** (`components/*.tsx`):
   - São as "cenas" ou "composições" individuais
   - Cada componente é auto-contido e reutilizável
   - Toda composição usa `<AbsoluteFill>` como wrapper raiz
   - Estruture o timing com comentários: `// frame 0-20: entrada`, etc.

3. **Exports** (`index.ts`):
   ```tsx
   export { MonetraSequence } from './MonetraSequence'
   export * from './components/RevenueChartCloseup'
   export * from './components/StatCardsCloseup'
   ```

4. **Nomenclatura**:
   - Sequence: `{Nome}Sequence.tsx` (ex: `IntroSequence.tsx`)
   - Componentes: `{Nome}.tsx` (ex: `TitleScene.tsx`, `FlickerText.tsx`)

---

## Quando adicionar novos artefatos

### Criar Nova Sequence

**Prefira usar o CLI:**
```bash
pnpm framecraft add sequence NomeDaSequence
```

**Criação manual:**
1. Criar pasta: `src/sequences/NomeDaSequence/`
2. Criar arquivos:
   - `NomeDaSequence.tsx` (arquivo principal)
   - `index.ts` (exports)
   - `components/` (pasta para componentes)
3. Adicionar componentes em `components/`
4. Exportar tudo no `index.ts`
5. Registrar no `Root.tsx`

### Criar Nova Screen

**Prefira usar o CLI:**
```bash
pnpm framecraft add screen NomeDaTela
```

**Criação manual:**
Siga os templates em `packages/cli/src/templates/`.

---

## Exports

```ts
// Correto
import { tokens, FadeIn, springs, ScreenMockup } from '@motion/core'
import { brandTokens } from '../brand/tokens'

// Errado
import { tokens } from '../../packages/core/src/design-system/tokens'
```

---

## Checklist antes de commitar

- [ ] Nenhum valor hardcoded de cor, fonte ou espaçamento
- [ ] Toda animação usa `useCurrentFrame()`, não CSS
- [ ] Screens têm CSS com namespace próprio
- [ ] Novos componentes exportados no `index.ts` do seu pacote
- [ ] Types explícitos em todos os props (sem `any`)
