import React from 'react'
import { useCurrentFrame, interpolate } from 'remotion'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import './WateringCardAnimated.css'

export const WateringCardAnimated: React.FC = () => {
  const frame = useCurrentFrame()

  const floatY = Math.sin((frame / 28) * Math.PI) * 6
  const glowPulse = (Math.sin((frame / 22) * Math.PI) + 1) / 2
  const glowSpread = interpolate(glowPulse, [0, 1], [4, 14])
  const glowAlpha = interpolate(glowPulse, [0, 1], [0.1, 0.35])
  const boltScale = 1 + Math.sin((frame / 18) * Math.PI) * 0.12
  const lineH = interpolate(Math.sin((frame / 35) * Math.PI), [-1, 1], [38, 54])

  const PERIOD = 48
  const drops = [0, 1, 2].map((i) => {
    const phase = ((frame + i * 17) % PERIOD) / PERIOD
    return {
      y: phase * lineH,
      opacity: phase < 0.18 ? phase / 0.18 : phase > 0.72 ? (1 - phase) / 0.28 : 1,
    }
  })

  return (
    <div
      className="greenhouse-dashboard-screen__watering-animated"
      style={{ transform: `translateY(${floatY}px)` }}
    >
      {/* Glow */}
      <div
        className="greenhouse-dashboard-screen__watering-glow"
        style={{
          opacity: glowAlpha,
          filter: `blur(${glowSpread}px)`,
        }}
      />

      {/* Card */}
      <div className="greenhouse-dashboard-screen__watering-card">
        <span className="greenhouse-dashboard-screen__watering-label">Watering</span>
        <div
          className="greenhouse-dashboard-screen__watering-bolt"
          style={{ transform: `scale(${boltScale})` }}
        >
          <MaterialIcon size={16} color={tokens.color.brand}>bolt</MaterialIcon>
        </div>
      </div>

      {/* Line + drops */}
      <div
        className="greenhouse-dashboard-screen__watering-line"
        style={{ height: lineH }}
      >
        {drops.map((drop, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: drop.y,
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: drop.opacity,
            }}
          >
            <MaterialIcon size={8} color={tokens.color.brand}>water_drop</MaterialIcon>
          </div>
        ))}
      </div>
    </div>
  )
}
