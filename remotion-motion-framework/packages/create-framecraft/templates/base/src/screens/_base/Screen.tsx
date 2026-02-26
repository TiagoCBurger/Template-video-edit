import React from 'react'
import './screen-base.css'

export interface ScreenProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export const Screen: React.FC<ScreenProps> = ({ children, className, style }) => (
  <div className={`screen-base ${className ?? ''}`} style={style}>
    {children}
  </div>
)
