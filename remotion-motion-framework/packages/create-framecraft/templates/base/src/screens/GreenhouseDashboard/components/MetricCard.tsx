import React from 'react'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useSlideUp, useCounter } from './hooks'
import type { MetricCardData } from '../types'
import './MetricCard.css'

interface MetricCardComponentProps extends MetricCardData {
  delay: number
  isStatic?: boolean
}

export const MetricCard: React.FC<MetricCardComponentProps> = ({
  icon,
  label,
  value,
  unit,
  desc,
  delay,
  isStatic,
}) => {
  const anim = useSlideUp(delay, 4)
  const n = useCounter(delay + 5, value, 30)

  return (
    <div
      className="greenhouse-dashboard-screen__metric-card"
      style={isStatic ? undefined : anim}
    >
      <div className="greenhouse-dashboard-screen__metric-label-row">
        <MaterialIcon size={20} color={tokens.color.onSurfaceMuted}>{icon}</MaterialIcon>
        <span className="greenhouse-dashboard-screen__metric-label">{label}</span>
      </div>

      <div className="greenhouse-dashboard-screen__metric-value-wrap">
        <div className="greenhouse-dashboard-screen__metric-value-row">
          <span className="greenhouse-dashboard-screen__metric-value">
            {isStatic ? value : n}
          </span>
          <span className="greenhouse-dashboard-screen__metric-unit">{unit}</span>
        </div>
        <p className="greenhouse-dashboard-screen__metric-desc">{desc}</p>
      </div>

      <div className="greenhouse-dashboard-screen__metric-circle" />
    </div>
  )
}
