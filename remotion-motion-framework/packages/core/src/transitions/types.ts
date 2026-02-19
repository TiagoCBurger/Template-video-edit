import React from 'react'

export type Direction = 'up' | 'down' | 'left' | 'right'
export type Easing = (t: number) => number

export interface TransitionProps {
  children: React.ReactNode
  /** Frame de início da animação. Default: 0 */
  from?: number
  /** Duração em frames. Default: tokens.motion.durationNormal */
  duration?: number
  /** Delay em frames antes de iniciar. Default: 0 */
  delay?: number
  /** Estilo CSS adicional no wrapper */
  style?: React.CSSProperties
}

export interface DirectionalTransitionProps extends TransitionProps {
  /** Direção da animação */
  direction?: Direction
}
