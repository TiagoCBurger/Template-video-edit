import React from 'react'
import { useCurrentFrame, interpolate } from 'remotion'
import { tokens } from '../design-system/tokens'
import { createBezierEasing, easings } from '../animations/easings'

const easeOutSmooth = createBezierEasing(easings.easeOutSmooth)

export interface GradientTextProps {
  children: React.ReactNode
  /** Cores do gradiente. Default: brand → accent */
  colors?: string[]
  /** Ângulo do gradiente em graus. Default: 135 */
  angle?: number
  /** Se o gradiente deve animar (shift). Default: false */
  animate?: boolean
  /** Velocidade da animação (px por frame). Default: 2 */
  speed?: number
  /** Frame de início do fade-in. Default: 0 */
  from?: number
  /** Duração do fade-in. Default: durationNormal */
  fadeInDuration?: number
  style?: React.CSSProperties
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  colors = [tokens.color.brand, tokens.color.accent],
  angle = 135,
  animate = false,
  speed = 2,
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

  const offset = animate ? frame * speed : 0
  const gradient = `linear-gradient(${angle}deg, ${colors.join(', ')})`

  return (
    <span
      style={{
        opacity,
        background: gradient,
        backgroundSize: animate ? '200% 200%' : undefined,
        backgroundPosition: animate ? `${offset}% 50%` : undefined,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        display: 'inline-block',
        ...style,
      }}
    >
      {children}
    </span>
  )
}
