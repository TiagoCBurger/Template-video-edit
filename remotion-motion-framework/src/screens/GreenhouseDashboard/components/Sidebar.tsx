import React from 'react'
import { useCurrentFrame, useVideoConfig, spring } from 'remotion'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import type { NavItemData } from '../types'
import './Sidebar.css'

interface SidebarProps {
  isStatic?: boolean
  logoIcon: string
  navItems: NavItemData[]
}

export const Sidebar: React.FC<SidebarProps> = ({ isStatic, logoIcon, navItems }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const sl = isStatic
    ? 1
    : spring({ frame: frame - 5, fps, config: { damping: 16, stiffness: 70 } })

  return (
    <div
      className="greenhouse-dashboard-screen__sidebar"
      style={{ transform: isStatic ? undefined : `translateX(${(1 - sl) * -80}px)` }}
    >
      <div className="greenhouse-dashboard-screen__sidebar-logo">
        <MaterialIcon size={24} color="white">{logoIcon}</MaterialIcon>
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
            className={`greenhouse-dashboard-screen__sidebar-item${item.active ? ' greenhouse-dashboard-screen__sidebar-item--active' : ''}`}
            style={
              isStatic
                ? undefined
                : { opacity: p, transform: `scale(${0.5 + p * 0.5})` }
            }
          >
            <MaterialIcon size={20} color={item.active ? 'white' : tokens.color.onSurfaceMuted}>
              {item.icon}
            </MaterialIcon>
          </div>
        )
      })}

      <div className="greenhouse-dashboard-screen__sidebar-bottom">
        <MaterialIcon size={18} color={tokens.color.onSurfaceFaint}>dark_mode</MaterialIcon>
      </div>
    </div>
  )
}
