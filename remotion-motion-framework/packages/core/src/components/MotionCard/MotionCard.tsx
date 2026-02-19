import React from 'react'
import { useCurrentFrame, useVideoConfig, spring } from 'remotion'
import { springs } from '../../animations/springs'
import { tokens } from '../../design-system/tokens'
import './MotionCard.css'

export interface MotionCardProps {
  children: React.ReactNode
  /** Delay em frames antes de animar. Default: 0 */
  delay?: number
  /** Config de spring a usar. Default: 'gentle' */
  springConfig?: 'gentle' | 'snappy' | 'wobbly' | 'stiff'
  /** Cor de fundo do card. Default: token surfaceElevated */
  backgroundColor?: string
  /** Padding interno. Default: token spacing.lg */
  padding?: string
  /** Border radius. Default: token radius.lg */
  borderRadius?: string
  style?: React.CSSProperties
  className?: string
}

export const MotionCard: React.FC<MotionCardProps> = ({
  children,
  delay = 0,
  springConfig = 'gentle',
  backgroundColor = tokens.color.surfaceElevated,
  padding = tokens.spacing.lg,
  borderRadius = tokens.radius.lg,
  style,
  className,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const progress = spring({
    frame: frame - delay,
    fps,
    config: springs[springConfig],
  })

  const opacity = Math.min(progress * 1.5, 1)
  const translateY = (1 - progress) * 20
  const scale = 0.95 + progress * 0.05

  return (
    <div
      className={`motion-card ${className ?? ''}`}
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        background: backgroundColor,
        padding,
        borderRadius,
        border: `1px solid ${tokens.color.border}`,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
