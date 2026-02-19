import React from 'react'
import { useCurrentFrame, useVideoConfig, spring } from 'remotion'
import { springs } from '../animations/springs'
import { tokens } from '../design-system/tokens'
import type { TransitionProps } from './types'

export const ScaleReveal: React.FC<TransitionProps> = ({
  children,
  from = 0,
  duration = tokens.motion.durationNormal,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const startFrame = from + delay

  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: springs.gentle,
    durationInFrames: duration,
  })

  const scale = 0.85 + progress * 0.15
  const opacity = Math.min(progress * 1.5, 1)

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
