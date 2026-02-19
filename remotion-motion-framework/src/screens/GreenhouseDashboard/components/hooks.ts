import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion'

const SP = { damping: 14, stiffness: 80, mass: 0.6 }

export function useSpr(delay: number, cfg = SP) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return spring({ frame: frame - delay, fps, config: cfg })
}

export function useSlideUp(delay: number, depth = 0) {
  const p = useSpr(delay)
  const translateZ = depth * 60
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * 40}px) translateZ(${translateZ}px)`,
  }
}

export function useSlideDown(delay: number, depth = 0) {
  const p = useSpr(delay)
  const translateZ = depth * 60
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * -30}px) translateZ(${translateZ}px)`,
  }
}

export function useSlideRight(delay: number, depth = 0) {
  const p = useSpr(delay)
  const translateZ = depth * 60
  return {
    opacity: p,
    transform: `translateX(${(1 - p) * 60}px) translateZ(${translateZ}px)`,
  }
}

export function useScaleIn(delay: number, depth = 0) {
  const p = useSpr(delay, { damping: 12, stiffness: 100, mass: 0.5 })
  const translateZ = depth * 60
  return {
    opacity: p,
    transform: `scale(${0.9 + p * 0.1}) translateZ(${translateZ}px)`,
  }
}

export function useCounter(delay: number, target: number, dur = 35) {
  const frame = useCurrentFrame()
  return Math.round(
    interpolate(frame, [delay, delay + dur], [0, target], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }),
  )
}
