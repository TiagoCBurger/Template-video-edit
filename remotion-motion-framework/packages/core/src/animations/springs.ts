import type { SpringConfig } from 'remotion'

export const springs = {
  // Gentil — para entradas de conteúdo
  gentle: {
    damping: 20,
    mass: 1,
    stiffness: 100,
    overshootClamping: false,
  } satisfies Partial<SpringConfig>,

  // Wobbly — para elementos playful
  wobbly: {
    damping: 8,
    mass: 1,
    stiffness: 180,
    overshootClamping: false,
  } satisfies Partial<SpringConfig>,

  // Snappy — para UI crisp
  snappy: {
    damping: 30,
    mass: 0.8,
    stiffness: 300,
    overshootClamping: false,
  } satisfies Partial<SpringConfig>,

  // Stiff — sem bounce, rápido
  stiff: {
    damping: 40,
    mass: 1,
    stiffness: 400,
    overshootClamping: true,
  } satisfies Partial<SpringConfig>,

  // Slow — para transições cinematográficas
  slow: {
    damping: 50,
    mass: 2,
    stiffness: 80,
    overshootClamping: false,
  } satisfies Partial<SpringConfig>,
} as const
