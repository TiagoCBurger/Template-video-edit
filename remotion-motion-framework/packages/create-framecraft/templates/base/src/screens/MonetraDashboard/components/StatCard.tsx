import React from 'react'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useSlideUp } from './hooks'
import type { StatCardData } from '../types'
import './StatCard.css'

interface StatCardComponentProps extends StatCardData {
  delay: number
  isStatic?: boolean
}

export const StatCard: React.FC<StatCardComponentProps> = ({
  icon,
  label,
  value,
  change,
  positive,
  delay,
  isStatic,
}) => {
  const anim = useSlideUp(delay, 4)

  return (
    <div
      className="monetra-dashboard-screen__stat-card"
      style={isStatic ? undefined : anim}
    >
      <div className="monetra-dashboard-screen__stat-top">
        <div className="monetra-dashboard-screen__stat-icon">
          <MaterialIcon size={20} color={tokens.color.brand}>{icon}</MaterialIcon>
        </div>
      </div>
      <div className="monetra-dashboard-screen__stat-bottom">
        <h4 className="monetra-dashboard-screen__stat-label">{label}</h4>
        <span className="monetra-dashboard-screen__stat-value">{value}</span>
        <span
          className="monetra-dashboard-screen__stat-change"
          style={{ color: positive ? tokens.color.success : tokens.color.danger }}
        >
          {change}
        </span>
      </div>
    </div>
  )
}
