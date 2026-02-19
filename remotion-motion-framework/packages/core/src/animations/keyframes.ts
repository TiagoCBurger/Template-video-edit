import { interpolate } from 'remotion'

/**
 * Define um conjunto de keyframes para animações complexas.
 * Cada keyframe mapeia um frame para um valor, e a função retorna
 * o valor interpolado no frame atual.
 */
export interface Keyframe {
  frame: number
  value: number
}

export interface KeyframeConfig {
  keyframes: Keyframe[]
  extrapolateLeft?: 'clamp' | 'extend' | 'identity'
  extrapolateRight?: 'clamp' | 'extend' | 'identity'
  easing?: (t: number) => number
}

/**
 * Interpola entre múltiplos keyframes no frame atual.
 */
export const evaluateKeyframes = (currentFrame: number, config: KeyframeConfig): number => {
  const { keyframes, extrapolateLeft = 'clamp', extrapolateRight = 'clamp', easing } = config

  if (keyframes.length < 2) {
    return keyframes[0]?.value ?? 0
  }

  const frames = keyframes.map((k) => k.frame)
  const values = keyframes.map((k) => k.value)

  return interpolate(currentFrame, frames, values, {
    extrapolateLeft,
    extrapolateRight,
    easing,
  })
}

/**
 * Helper para criar keyframes de forma mais concisa.
 * Exemplo: kf(0, 0, 15, 1, 30, 0) → [{frame:0, value:0}, {frame:15, value:1}, {frame:30, value:0}]
 */
export const kf = (...pairs: number[]): Keyframe[] => {
  const result: Keyframe[] = []
  for (let i = 0; i < pairs.length; i += 2) {
    result.push({ frame: pairs[i], value: pairs[i + 1] })
  }
  return result
}
