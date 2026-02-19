import React from 'react'
import { useCurrentFrame, interpolate } from 'remotion'
import { createBezierEasing, easings } from '../animations/easings'
import { tokens } from '../design-system/tokens'
import type { TransitionProps } from './types'

const easeOutExpo = createBezierEasing(easings.easeOutExpo)

export const BlurReveal: React.FC<TransitionProps> = ({
  children,
  from = 0,
  duration = tokens.motion.durationSlow,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame()
  const startFrame = from + delay

  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOutExpo,
  })

  const blur = interpolate(progress, [0, 1], [20, 0])
  const opacity = interpolate(progress, [0, 0.4, 1], [0, 0.8, 1])
  const scale = interpolate(progress, [0, 1], [1.05, 1])

  return (
    <div
      style={{
        opacity,
        filter: `blur(${blur}px)`,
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
