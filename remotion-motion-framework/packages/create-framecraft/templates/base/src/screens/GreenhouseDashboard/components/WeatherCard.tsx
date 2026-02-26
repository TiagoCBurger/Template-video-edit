import React from 'react'
import { Img } from 'remotion'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useScaleIn, useSlideUp, useCounter } from './hooks'
import type { HeroCardData } from '../types'
import './WeatherCard.css'

interface WeatherCardProps {
  isStatic?: boolean
  data: HeroCardData
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ isStatic, data }) => {
  const anim = useScaleIn(18, 5)
  const animatedValue = useCounter(28, data.value, 40)
  const imgAnim = useSlideUp(32, 3)

  return (
    <div
      className="greenhouse-dashboard-screen__weather-card"
      style={isStatic ? undefined : { ...anim, transformOrigin: 'center center' }}
    >
      <div className="greenhouse-dashboard-screen__weather-top">
        <div>
          <p className="greenhouse-dashboard-screen__weather-date">{data.date}</p>
          <div className="greenhouse-dashboard-screen__weather-temp-row">
            <span className="greenhouse-dashboard-screen__weather-temp">
              {isStatic ? data.value : animatedValue}{data.unit}
            </span>
            <div className="greenhouse-dashboard-screen__weather-icon-col">
              <MaterialIcon size={28} color={tokens.color.warning}>{data.weatherIcon}</MaterialIcon>
              <p className="greenhouse-dashboard-screen__weather-detail">
                {data.weatherDetail}
              </p>
            </div>
          </div>
        </div>

        <div className="greenhouse-dashboard-screen__weather-location">
          <MaterialIcon size={18} color={tokens.color.onSurfaceMuted}>location_on</MaterialIcon>
          {data.location}
        </div>
      </div>

      {data.image && (
        <div
          className="greenhouse-dashboard-screen__weather-image-wrap"
          style={isStatic ? undefined : imgAnim}
        >
          <div className="greenhouse-dashboard-screen__weather-image-container">
            <Img
              src={data.image}
              className="greenhouse-dashboard-screen__weather-image"
            />
            {data.imageLabel && (
              <div className="greenhouse-dashboard-screen__weather-label">
                {data.imageLabel}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
