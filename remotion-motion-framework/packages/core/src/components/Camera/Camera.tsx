import React from 'react'
import { useVideoConfig } from 'remotion'
import './Camera.css'

export interface CameraProps {
  children: React.ReactNode
  /** Translacao horizontal em px. Default: 0 */
  x?: number
  /** Translacao vertical em px. Default: 0 */
  y?: number
  /** Fator de zoom. 1 = normal, 1.5 = zoom in 50%. Default: 1 */
  zoom?: number
  /** Rotacao em graus. Default: 0 */
  rotation?: number
  /** Origem X do transform. Default: '50%' */
  originX?: string
  /** Origem Y do transform. Default: '50%' */
  originY?: string
  /**
   * Padding interno em px para evitar corte nas bordas durante zoom.
   * O conteudo cresce alem do viewport e e centralizado.
   * Default: 0
   */
  overscan?: number
}

export const Camera: React.FC<CameraProps> = ({
  children,
  x = 0,
  y = 0,
  zoom = 1,
  rotation = 0,
  originX = '50%',
  originY = '50%',
  overscan = 0,
}) => {
  const { width, height } = useVideoConfig()

  return (
    // Viewport — define o enquadramento e NUNCA deixa vazar
    <div
      className="camera-viewport"
      style={{ width, height }}
    >
      {/* Stage — recebe os transforms da camera */}
      <div
        className="camera-stage"
        style={{
          width: width + overscan * 2,
          height: height + overscan * 2,
          marginLeft: -overscan,
          marginTop: -overscan,
          transformOrigin: `${originX} ${originY}`,
          transform: `
            translateX(${x}px)
            translateY(${y}px)
            scale(${zoom})
            rotate(${rotation}deg)
          `,
        }}
      >
        {children}
      </div>
    </div>
  )
}
