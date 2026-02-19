import React from 'react'
import { useCurrentFrame, interpolate } from 'remotion'
import { createBezierEasing, easings } from '../animations/easings'
import { tokens } from '../design-system/tokens'
import type { TransitionProps } from './types'

const easeOutSmooth = createBezierEasing(easings.easeOutSmooth)

export const FadeIn: React.FC<TransitionProps> = ({
  children,
  from = 0,
  duration = tokens.motion.durationNormal,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame()
  const startFrame = from + delay

  const opacity = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOutSmooth,
  })

  return <div style={{ opacity, width: '100%', height: '100%', ...style }}>{children}</div>
}
