import React from 'react'
import { Img } from 'remotion'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useSlideDown, useScaleIn } from './hooks'
import './Header.css'

interface HeaderProps {
  isStatic?: boolean
  title: string
  searchPlaceholder: string
  avatarUrl?: string
}

export const Header: React.FC<HeaderProps> = ({
  isStatic,
  title,
  searchPlaceholder,
  avatarUrl,
}) => {
  const hd = useSlideDown(10, 2)
  const sr = useSlideDown(16, 3)
  const av = useScaleIn(20, 4)

  return (
    <div className="greenhouse-dashboard-screen__header">
      <div style={isStatic ? undefined : hd}>
        <span className="greenhouse-dashboard-screen__header-title">
          {title}
        </span>
      </div>

      <div className="greenhouse-dashboard-screen__header-actions">
        <div
          className="greenhouse-dashboard-screen__search"
          style={isStatic ? undefined : sr}
        >
          <MaterialIcon size={18} color={tokens.color.onSurfaceMuted}>search</MaterialIcon>
          <span className="greenhouse-dashboard-screen__search-placeholder">{searchPlaceholder}</span>
        </div>

        {avatarUrl && (
          <div
            className="greenhouse-dashboard-screen__avatar"
            style={isStatic ? undefined : av}
          >
            <Img
              src={avatarUrl}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
