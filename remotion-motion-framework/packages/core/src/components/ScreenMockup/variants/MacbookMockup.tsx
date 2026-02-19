import React from 'react'
import '../ScreenMockup.css'

interface MacbookMockupProps {
  children: React.ReactNode
  width?: number
  url?: string
  style?: React.CSSProperties
}

export const MacbookMockup: React.FC<MacbookMockupProps> = ({
  children,
  width = 800,
  style,
}) => {
  const aspectRatio = 16 / 10
  const screenHeight = width / aspectRatio

  return (
    <div className="screen-mockup screen-mockup--macbook" style={{ width, ...style }}>
      <div className="screen-mockup__bezel">
        <div className="screen-mockup__toolbar">
          <div className="screen-mockup__dots">
            <div className="screen-mockup__dot screen-mockup__dot--red" />
            <div className="screen-mockup__dot screen-mockup__dot--yellow" />
            <div className="screen-mockup__dot screen-mockup__dot--green" />
          </div>
        </div>
        <div className="screen-mockup__content" style={{ height: screenHeight }}>
          {children}
        </div>
      </div>
      <div className="screen-mockup__base" />
    </div>
  )
}
