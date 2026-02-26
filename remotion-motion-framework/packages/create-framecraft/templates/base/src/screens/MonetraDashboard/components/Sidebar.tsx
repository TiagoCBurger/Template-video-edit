import React from 'react'
import { useCurrentFrame, useVideoConfig, spring } from 'remotion'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import type { NavItemData } from '../types'
import './Sidebar.css'

interface SidebarProps {
  isStatic?: boolean
  navItems: NavItemData[]
}

export const Sidebar: React.FC<SidebarProps> = ({ isStatic, navItems }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const sl = isStatic
    ? 1
    : spring({ frame: frame - 5, fps, config: { damping: 16, stiffness: 70 } })

  return (
    <div
      className="monetra-dashboard-screen__sidebar"
      style={{ transform: isStatic ? undefined : `translateX(${(1 - sl) * -80}px)` }}
    >
      <div className="monetra-dashboard-screen__sidebar-logo">
        <MaterialIcon size={28} color={tokens.color.brand}>token</MaterialIcon>
      </div>

      {navItems.map((item, i) => {
        const p = isStatic
          ? 1
          : spring({
              frame: frame - (10 + i * 4),
              fps,
              config: { damping: 12, stiffness: 100 },
            })
        return (
          <div
            key={i}
            className={`monetra-dashboard-screen__sidebar-item${item.active ? ' monetra-dashboard-screen__sidebar-item--active' : ''}`}
            style={
              isStatic
                ? undefined
                : { opacity: p, transform: `scale(${0.5 + p * 0.5})` }
            }
          >
            <MaterialIcon
              size={22}
              color={item.active ? tokens.color.brand : tokens.color.onSurfaceMuted}
            >
              {item.icon}
            </MaterialIcon>
          </div>
        )
      })}

      <div className="monetra-dashboard-screen__sidebar-bottom">
        <MaterialIcon size={22} color={tokens.color.onSurfaceFaint}>settings</MaterialIcon>
        <MaterialIcon size={22} color={tokens.color.onSurfaceFaint}>logout</MaterialIcon>
      </div>
    </div>
  )
}
