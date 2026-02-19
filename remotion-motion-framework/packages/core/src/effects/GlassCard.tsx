import React from 'react'
import { useCurrentFrame, interpolate } from 'remotion'
import { tokens } from '../design-system/tokens'
import { createBezierEasing, easings } from '../animations/easings'

const easeOutSmooth = createBezierEasing(easings.easeOutSmooth)

export interface GlassCardProps {
  children: React.ReactNode
  /** Intensidade do blur de fundo. Default: 20 */
  blur?: number
  /** Opacidade do fundo. Default: 0.1 */
  backgroundOpacity?: number
  /** Cor da borda. Default: token border */
  borderColor?: string
  /** Raio da borda. Default: token radius.lg */
  borderRadius?: string
  /** Frame de início da animação. Default: 0 */
  from?: number
  /** Duração do fade-in. Default: durationNormal */
  fadeInDuration?: number
  style?: React.CSSProperties
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  blur = 20,
  backgroundOpacity = 0.1,
  borderColor = tokens.color.border,
  borderRadius = tokens.radius.lg,
  from = 0,
  fadeInDuration = tokens.motion.durationNormal,
  style,
}) => {
  const frame = useCurrentFrame()

  const opacity = interpolate(frame, [from, from + fadeInDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOutSmooth,
  })

  return (
    <div
      style={{
        opacity,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        background: `rgba(255, 255, 255, ${backgroundOpacity})`,
        border: `1px solid ${borderColor}`,
        borderRadius,
        padding: tokens.spacing.lg,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
