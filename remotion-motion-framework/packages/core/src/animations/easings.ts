// Todas as curvas como arrays [x1, y1, x2, y2] para uso com bezier()
// e como strings CSS para uso em transitions

export const easings = {
  // Suaves
  easeOutSmooth: [0.16, 1, 0.3, 1] as const,
  easeOutExpo: [0.19, 1, 0.22, 1] as const,
  easeOutQuart: [0.25, 1, 0.5, 1] as const,
  easeInOutSmooth: [0.87, 0, 0.13, 1] as const,

  // Snappy (para UI)
  easeOutBack: [0.34, 1.56, 0.64, 1] as const,
  easeOutSnappy: [0.2, 0, 0, 1] as const,

  // Dramáticas
  easeInExpo: [0.7, 0, 0.84, 0] as const,
  easeInOutExpo: [0.87, 0, 0.13, 1] as const,
} as const

// Helper para gerar string CSS
export const easingToCss = (easing: readonly [number, number, number, number]) =>
  `cubic-bezier(${easing.join(', ')})`

// Helper para criar função de easing a partir de curva cubic-bezier
// Usa aproximação de De Casteljau para avaliar bezier em t
export const createBezierEasing = (
  curve: readonly [number, number, number, number],
): ((t: number) => number) => {
  const [x1, y1, x2, y2] = curve

  return (t: number): number => {
    if (t === 0 || t === 1) return t

    // Newton-Raphson para encontrar t dado x
    let guessT = t
    for (let i = 0; i < 8; i++) {
      const currentX =
        3 * (1 - guessT) * (1 - guessT) * guessT * x1 +
        3 * (1 - guessT) * guessT * guessT * x2 +
        guessT * guessT * guessT
      const currentSlope =
        3 * (1 - guessT) * (1 - guessT) * x1 +
        6 * (1 - guessT) * guessT * (x2 - x1) +
        3 * guessT * guessT * (1 - x2)

      if (Math.abs(currentSlope) < 1e-7) break
      guessT -= (currentX - t) / currentSlope
    }

    // Avaliar y no guessT encontrado
    return (
      3 * (1 - guessT) * (1 - guessT) * guessT * y1 +
      3 * (1 - guessT) * guessT * guessT * y2 +
      guessT * guessT * guessT
    )
  }
}
