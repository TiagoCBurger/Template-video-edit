import React from 'react'
import { tokens } from '../design-system/tokens'

export interface NoiseBgProps {
  children: React.ReactNode
  /** Opacidade do noise. Default: 0.03 */
  noiseOpacity?: number
  /** Cor de fundo base. Default: token surface */
  backgroundColor?: string
  style?: React.CSSProperties
}

/**
 * Background com textura de noise sutil via SVG inline.
 * Adiciona profundidade visual sem imagens externas.
 */
export const NoiseBg: React.FC<NoiseBgProps> = ({
  children,
  noiseOpacity = 0.03,
  backgroundColor = tokens.color.surface,
  style,
}) => {
  // SVG noise pattern inline (evita dependência de arquivo externo)
  const noiseSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" opacity="${noiseOpacity}"/>
    </svg>
  `

  const encodedNoise = `url("data:image/svg+xml,${encodeURIComponent(noiseSvg)}")`

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: backgroundColor,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: encodedNoise,
          backgroundRepeat: 'repeat',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>
        {children}
      </div>
    </div>
  )
}
