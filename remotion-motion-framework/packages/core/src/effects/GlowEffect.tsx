import React from 'react'
import { useCurrentFrame, interpolate } from 'remotion'
import { tokens } from '../design-system/tokens'
import { createBezierEasing, easings } from '../animations/easings'

const easeInOutSmooth = createBezierEasing(easings.easeInOutSmooth)

export interface GlowEffectProps {
  children: React.ReactNode
  /** Cor do glow. Default: token brand */
  color?: string
  /** Intensidade do blur em px. Default: 40 */
  intensity?: number
  /** Se o glow deve pulsar. Default: false */
  pulse?: boolean
  /** Duração de um ciclo de pulso em frames. Default: 60 */
  pulseDuration?: number
  /** Frame de início. Default: 0 */
  from?: number
  /** Duração do fade-in em frames. Default: durationNormal */
  fadeInDuration?: number
  style?: React.CSSProperties
}

export const GlowEffect: React.FC<GlowEffectProps> = ({
  children,
  color = tokens.color.brand,
  intensity = 40,
  pulse = false,
  pulseDuration = 60,
  from = 0,
  fadeInDuration = tokens.motion.durationNormal,
  style,
}) => {
  const frame = useCurrentFrame()

  const fadeIn = interpolate(frame, [from, from + fadeInDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInOutSmooth,
  })

  let glowIntensity = intensity * fadeIn
  if (pulse) {
    const cycleProgress = ((frame - from) % pulseDuration) / pulseDuration
    const pulseMultiplier = interpolate(
      Math.sin(cycleProgress * Math.PI * 2),
      [-1, 1],
      [0.6, 1],
    )
    glowIntensity *= pulseMultiplier
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', ...style }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: `blur(${glowIntensity}px)`,
          opacity: fadeIn * 0.6,
          background: color,
          borderRadius: 'inherit',
          zIndex: 0,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>
        {children}
      </div>
    </div>
  )
}
