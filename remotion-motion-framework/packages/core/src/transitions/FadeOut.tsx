import React from 'react'
import { useCurrentFrame, interpolate } from 'remotion'
import { createBezierEasing, easings } from '../animations/easings'
import { tokens } from '../design-system/tokens'
import type { TransitionProps } from './types'

const easeInExpo = createBezierEasing(easings.easeInExpo)

export const FadeOut: React.FC<TransitionProps> = ({
  children,
  from = 0,
  duration = tokens.motion.durationNormal,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame()
  const startFrame = from + delay

  const opacity = interpolate(frame, [startFrame, startFrame + duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeInExpo,
  })

  return <div style={{ opacity, width: '100%', height: '100%', ...style }}>{children}</div>
}
