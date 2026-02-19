import React from 'react'
import { BrowserMockup } from './variants/BrowserMockup'
import { MacbookMockup } from './variants/MacbookMockup'
import { MobileMockup } from './variants/MobileMockup'

export type MockupDevice = 'browser' | 'macbook' | 'mobile'

export interface ScreenMockupProps {
  device?: MockupDevice
  children: React.ReactNode
  /** Largura do mockup em px */
  width?: number
  /** URL fake para exibir na barra do browser */
  url?: string
  style?: React.CSSProperties
}

export const ScreenMockup: React.FC<ScreenMockupProps> = ({
  device = 'browser',
  children,
  width = 800,
  url = 'app.example.com',
  style,
}) => {
  const props = { children, width, url, style }

  switch (device) {
    case 'macbook':
      return <MacbookMockup {...props} />
    case 'mobile':
      return <MobileMockup {...props} />
    default:
      return <BrowserMockup {...props} />
  }
}
