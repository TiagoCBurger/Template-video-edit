import React from 'react'
import '../ScreenMockup.css'

interface MobileMockupProps {
  children: React.ReactNode
  width?: number
  url?: string
  style?: React.CSSProperties
}

export const MobileMockup: React.FC<MobileMockupProps> = ({
  children,
  width = 375,
  style,
}) => {
  const aspectRatio = 9 / 19.5
  const height = width / aspectRatio

  return (
    <div
      className="screen-mockup screen-mockup--mobile"
      style={{ width, height, position: 'relative', ...style }}
    >
      <div className="screen-mockup__notch" />
      <div className="screen-mockup__content" style={{ width: '100%', height: '100%' }}>
        {children}
      </div>
      <div className="screen-mockup__home-indicator" />
    </div>
  )
}
