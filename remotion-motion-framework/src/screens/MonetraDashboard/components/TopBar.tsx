import React from 'react'
import { useCurrentFrame, useVideoConfig, spring, Img, staticFile } from 'remotion'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useSlideDown, useScaleIn } from './hooks'
import './TopBar.css'

interface TopBarProps {
  isStatic?: boolean
  brandName: string
  navTabs: string[]
  avatarUrl?: string
}

export const TopBar: React.FC<TopBarProps> = ({ isStatic, brandName, navTabs, avatarUrl }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const brandAnim = useSlideDown(6, 3)
  const navAnim = useScaleIn(12, 14)
  const bellAnim = useScaleIn(18, 14)

  return (
    <div className="monetra-dashboard-screen__topbar">
      <div
        className="monetra-dashboard-screen__topbar-brand"
        style={isStatic ? undefined : brandAnim}
      >
        {brandName}
      </div>

      <nav
        className="monetra-dashboard-screen__topbar-nav"
        style={isStatic ? undefined : navAnim}
      >
        {navTabs.map((tab, i) => {
          const p = isStatic
            ? 1
            : spring({
                frame: frame - (14 + i * 3),
                fps,
                config: { damping: 14, stiffness: 120 },
              })
          return (
            <span
              key={tab}
              className={`monetra-dashboard-screen__topbar-tab${i === 0 ? ' monetra-dashboard-screen__topbar-tab--active' : ''}`}
              style={isStatic ? undefined : { opacity: p }}
            >
              {tab}
            </span>
          )
        })}
      </nav>

      <div
        className="monetra-dashboard-screen__topbar-actions"
        style={isStatic ? undefined : bellAnim}
      >
        <div className="monetra-dashboard-screen__topbar-bell">
          <MaterialIcon size={20} color={tokens.color.onSurfaceMuted}>notifications</MaterialIcon>
        </div>
        <div className="monetra-dashboard-screen__topbar-avatar">
          {avatarUrl && (
            <Img
              src={staticFile(avatarUrl)}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
