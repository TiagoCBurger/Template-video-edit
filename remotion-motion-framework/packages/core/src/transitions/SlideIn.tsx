import React from 'react'
import { useCurrentFrame, useVideoConfig, spring } from 'remotion'
import { springs } from '../animations/springs'
import { tokens } from '../design-system/tokens'
import type { DirectionalTransitionProps } from './types'

const getTranslate = (direction: 'up' | 'down' | 'left' | 'right', progress: number) => {
  const offset = 1 - progress
  switch (direction) {
    case 'up':
      return `translateY(${offset * 60}px)`
    case 'down':
      return `translateY(${-offset * 60}px)`
    case 'left':
      return `translateX(${offset * 60}px)`
    case 'right':
      return `translateX(${-offset * 60}px)`
  }
}

export const SlideIn: React.FC<DirectionalTransitionProps> = ({
  children,
  from = 0,
  duration = tokens.motion.durationNormal,
  delay = 0,
  direction = 'up',
  style,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const startFrame = from + delay

  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: springs.snappy,
    durationInFrames: duration,
  })

  const opacity = Math.min(progress * 2, 1)
  const transform = getTranslate(direction, progress)

  return (
    <div style={{ opacity, transform, width: '100%', height: '100%', ...style }}>{children}</div>
  )
}
