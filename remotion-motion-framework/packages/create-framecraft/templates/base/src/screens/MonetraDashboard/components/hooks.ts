import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion'

/** Generic spring helper */
export function useSpr(delay: number, damping = 14, stiffness = 100, mass = 0.6) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return spring({ frame: frame - delay, fps, config: { damping, stiffness, mass } })
}

/** Slide up + fade in */
export function useSlideUp(delay: number, dist = 30) {
  const p = useSpr(delay)
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * dist}px)`,
  }
}

/** Slide down + fade in */
export function useSlideDown(delay: number, dist = 20) {
  const p = useSpr(delay)
  return {
    opacity: p,
    transform: `translateY(${(p - 1) * dist}px)`,
  }
}

/** Slide right + fade in */
export function useSlideRight(delay: number, dist = 30) {
  const p = useSpr(delay)
  return {
    opacity: p,
    transform: `translateX(${(p - 1) * dist}px)`,
  }
}

/** Scale in + fade in */
export function useScaleIn(delay: number, damping = 14) {
  const p = useSpr(delay, damping)
  return {
    opacity: p,
    transform: `scale(${0.85 + p * 0.15})`,
  }
}

/** Animated counter */
export function useCounter(delay: number, target: number, duration = 30) {
  const frame = useCurrentFrame()
  const local = Math.max(frame - delay, 0)
  const p = interpolate(local, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  return Math.round(p * target)
}

/** Bar growth spring (for chart bars) */
export function useBarGrow(delay: number, targetHeight: number) {
  const p = useSpr(delay, 16, 80, 0.8)
  return p * targetHeight
}
