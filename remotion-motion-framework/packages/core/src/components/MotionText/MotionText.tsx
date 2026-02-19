import React from 'react'
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion'
import { springs } from '../../animations/springs'
import { tokens } from '../../design-system/tokens'
import './MotionText.css'

export type MotionTextVariant = 'slide-up' | 'slide-down' | 'fade' | 'scale' | 'blur'

export interface MotionTextProps {
  children: React.ReactNode
  variant?: MotionTextVariant
  delay?: number
  springConfig?: 'gentle' | 'snappy' | 'wobbly' | 'stiff'
  style?: React.CSSProperties
  className?: string
}

export const MotionText: React.FC<MotionTextProps> = ({
  children,
  variant = 'slide-up',
  delay = 0,
  springConfig = 'gentle',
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

  const getAnimationStyle = (): React.CSSProperties => {
    switch (variant) {
      case 'slide-up':
        return {
          opacity: Math.min(progress * 2, 1),
          transform: `translateY(${(1 - progress) * 30}px)`,
        }
      case 'slide-down':
        return {
          opacity: Math.min(progress * 2, 1),
          transform: `translateY(${(1 - progress) * -30}px)`,
        }
      case 'fade':
        return {
          opacity: progress,
        }
      case 'scale':
        return {
          opacity: Math.min(progress * 1.5, 1),
          transform: `scale(${0.8 + progress * 0.2})`,
        }
      case 'blur': {
        const blur = interpolate(progress, [0, 1], [12, 0])
        return {
          opacity: Math.min(progress * 1.5, 1),
          filter: `blur(${blur}px)`,
        }
      }
    }
  }

  return (
    <div
      className={`motion-text ${className ?? ''}`}
      style={{
        ...getAnimationStyle(),
        ...style,
      }}
    >
      {children}
    </div>
  )
}
