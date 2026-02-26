import React from 'react'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useSlideUp, useSlideRight } from './hooks'
import type { AlertItemData, AlertCardData } from '../types'
import './AlertCard.css'

const AlertItem: React.FC<AlertItemData & { delay: number; isStatic?: boolean }> = ({
  icon,
  lbl,
  desc,
  ok,
  delay,
  isStatic,
}) => {
  const anim = useSlideUp(delay, 2)
  return (
    <div
      className="greenhouse-dashboard-screen__alert-item"
      style={isStatic ? undefined : anim}
    >
      <div className="greenhouse-dashboard-screen__alert-item-left">
        <div className="greenhouse-dashboard-screen__alert-icon-circle">
          <MaterialIcon size={24} color={tokens.color.brand}>{icon}</MaterialIcon>
        </div>
        <div>
          <p className="greenhouse-dashboard-screen__alert-item-label">{lbl}</p>
          <p className="greenhouse-dashboard-screen__alert-item-desc">{desc}</p>
        </div>
      </div>
      <div
        className={`greenhouse-dashboard-screen__alert-status${ok ? '' : ' greenhouse-dashboard-screen__alert-status--fail'}`}
      >
        <MaterialIcon size={14} color="white">{ok ? 'check' : 'close'}</MaterialIcon>
      </div>
    </div>
  )
}

interface AlertCardProps {
  isStatic?: boolean
  data: AlertCardData
}

export const AlertCard: React.FC<AlertCardProps> = ({ isStatic, data }) => {
  const anim = useSlideRight(42, 6)

  return (
    <div
      className="greenhouse-dashboard-screen__alert-card"
      style={isStatic ? undefined : anim}
    >
      <h2 className="greenhouse-dashboard-screen__alert-title">{data.title}</h2>
      <p className="greenhouse-dashboard-screen__alert-subtitle">
        {data.subtitle}
      </p>
      <div className="greenhouse-dashboard-screen__alert-list">
        {data.items.map((item, i) => (
          <AlertItem key={i} {...item} delay={52 + i * 6} isStatic={isStatic} />
        ))}
      </div>
    </div>
  )
}
