import React from 'react'
import '../ScreenMockup.css'

interface BrowserMockupProps {
  children: React.ReactNode
  width?: number
  url?: string
  style?: React.CSSProperties
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  children,
  width = 800,
  url = 'app.example.com',
  style,
}) => {
  const aspectRatio = 16 / 10
  const height = width / aspectRatio

  return (
    <div className="screen-mockup screen-mockup--browser" style={{ width, height, ...style }}>
      <div className="screen-mockup__toolbar">
        <div className="screen-mockup__dots">
          <div className="screen-mockup__dot screen-mockup__dot--red" />
          <div className="screen-mockup__dot screen-mockup__dot--yellow" />
          <div className="screen-mockup__dot screen-mockup__dot--green" />
        </div>
        <div className="screen-mockup__url-bar">
          <span style={{ marginRight: 6, opacity: 0.5 }}>🔒</span>
          {url}
        </div>
      </div>
      <div className="screen-mockup__content">{children}</div>
    </div>
  )
}
