import React from 'react'
import { useCurrentFrame, useVideoConfig, spring } from 'remotion'
import { tokens } from '@framecraft/core'
import { useSlideUp } from './hooks'
import { WateringChart } from './WateringChart'
import { WateringCardAnimated } from './WateringCardAnimated'
import type { ActivityCardData } from '../types'
import './ActivityCard.css'

const CHART_W = 520
const CHART_H = 110

interface ActivityCardComponentProps {
  isStatic?: boolean
  data: ActivityCardData
}

const ScheduleItem: React.FC<{
  title: string
  time: string
  buttonLabel: string
  delay: number
  isStatic?: boolean
}> = ({ title, time, buttonLabel, delay, isStatic }) => {
  const anim = useSlideUp(delay, 3)
  return (
    <div
      className="greenhouse-dashboard-screen__schedule-item"
      style={isStatic ? undefined : anim}
    >
      <div className="greenhouse-dashboard-screen__schedule-left">
        <div className="greenhouse-dashboard-screen__schedule-dot" />
        <div>
          <p className="greenhouse-dashboard-screen__schedule-title">{title}</p>
          <p className="greenhouse-dashboard-screen__schedule-time">{time}</p>
        </div>
      </div>
      <div className="greenhouse-dashboard-screen__schedule-btn">{buttonLabel}</div>
    </div>
  )
}

export const ActivityCard: React.FC<ActivityCardComponentProps> = ({ isStatic, data }) => {
  const anim = useSlideUp(56, 5)
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  return (
    <div
      className="greenhouse-dashboard-screen__activity-card"
      style={isStatic ? undefined : anim}
    >
      <h2 className="greenhouse-dashboard-screen__activity-title">{data.title}</h2>
      <p className="greenhouse-dashboard-screen__activity-subtitle">
        {data.subtitle}
      </p>

      {/* Day chips */}
      <div className="greenhouse-dashboard-screen__activity-days">
        {data.days.map((d, i) => {
          const act = d === data.activeDay
          const p = isStatic
            ? 1
            : spring({
                frame: frame - (62 + i * 3),
                fps,
                config: { damping: 12, stiffness: 100 },
              })
          return (
            <div key={d} className="greenhouse-dashboard-screen__activity-day-wrap">
              <span
                className={`greenhouse-dashboard-screen__activity-day${act ? ' greenhouse-dashboard-screen__activity-day--active' : ''}`}
                style={
                  isStatic
                    ? undefined
                    : { opacity: p, transform: `scale(${0.6 + p * 0.4})` }
                }
              >
                {d}
              </span>
            </div>
          )
        })}
      </div>

      {/* Chart */}
      <div className="greenhouse-dashboard-screen__activity-chart">
        <WateringChart w={CHART_W} h={CHART_H} />
      </div>

      {/* Timeline area */}
      <div className="greenhouse-dashboard-screen__timeline">
        <div className="greenhouse-dashboard-screen__timeline-cols">
          {data.timeLabels.map((_, i) => (
            <div
              key={i}
              className="greenhouse-dashboard-screen__timeline-col"
              style={{
                borderRight: i < data.timeLabels.length - 1 ? `1px dashed ${tokens.color.border}` : 'none',
              }}
            >
              {i === 1 && (
                <div className="greenhouse-dashboard-screen__timeline-watering">
                  <WateringCardAnimated />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="greenhouse-dashboard-screen__timeline-bottom-line" />
        <div className="greenhouse-dashboard-screen__timeline-labels">
          {data.timeLabels.map((t) => (
            <span key={t} className="greenhouse-dashboard-screen__timeline-label">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Schedule items */}
      <div className="greenhouse-dashboard-screen__schedule-list">
        {data.scheduleItems.map((item, i) => (
          <ScheduleItem
            key={i}
            title={item.title}
            time={item.time}
            buttonLabel={item.buttonLabel}
            delay={80 + i * 6}
            isStatic={isStatic}
          />
        ))}
      </div>
    </div>
  )
}
