import React from 'react'
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion'
import { useFonts } from '../../brand/useFonts'
import { ChromeBar } from './components/ChromeBar'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { WeatherCard } from './components/WeatherCard'
import { MetricCard } from './components/MetricCard'
import { AlertCard } from './components/AlertCard'
import { ActivityCard } from './components/ActivityCard'
import { DEFAULT_DASHBOARD_DATA } from './types'
import type { GreenhouseDashboardProps, DashboardData } from './types'
import './GreenhouseDashboard.css'

const BASE_SCALE = 0.82
const METRIC_BASE_DELAY = 38
const METRIC_STAGGER = 6

export const GreenhouseDashboard: React.FC<GreenhouseDashboardProps> = ({
  isStatic,
  data: dataOverride,
}) => {
  useFonts()

  const d: DashboardData = { ...DEFAULT_DASHBOARD_DATA, ...dataOverride }

  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  // frame 0-20: fade in
  const fadeIn = isStatic
    ? 1
    : interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' })

  // frame 0-30: entry scale
  const entryScale = isStatic
    ? 1
    : interpolate(frame, [0, 30], [0.96, 1], {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })

  // Slow pan over lifetime
  const panScale = isStatic
    ? 1
    : interpolate(frame, [0, durationInFrames], [1.08, 0.98], {
        easing: Easing.inOut(Easing.quad),
      })
  const panX = isStatic
    ? 0
    : interpolate(frame, [0, durationInFrames], [-35, 30], {
        easing: Easing.inOut(Easing.sin),
      })
  const panY = isStatic
    ? 0
    : interpolate(frame, [0, durationInFrames], [-20, 18], {
        easing: Easing.inOut(Easing.sin),
      })

  return (
    <div className="greenhouse-dashboard-screen">
      <div
        style={{
          opacity: fadeIn,
          transform: `scale(${BASE_SCALE * panScale * entryScale}) translate(${panX}px, ${panY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <div className="greenhouse-dashboard-screen__window">
          <ChromeBar />

          <div className="greenhouse-dashboard-screen__body">
            <Sidebar
              isStatic={isStatic}
              logoIcon={d.logoIcon}
              navItems={d.navItems}
            />

            <div className="greenhouse-dashboard-screen__main">
              <Header
                isStatic={isStatic}
                title={d.title}
                searchPlaceholder={d.searchPlaceholder}
                avatarUrl={d.avatarUrl}
              />

              <div className="greenhouse-dashboard-screen__content-grid">
                {/* Left column */}
                <div className="greenhouse-dashboard-screen__col-left">
                  <WeatherCard isStatic={isStatic} data={d.heroCard} />
                  <div className="greenhouse-dashboard-screen__metrics-row">
                    {d.metrics.map((metric, i) => (
                      <MetricCard
                        key={i}
                        icon={metric.icon}
                        label={metric.label}
                        value={metric.value}
                        unit={metric.unit}
                        desc={metric.desc}
                        delay={METRIC_BASE_DELAY + i * METRIC_STAGGER}
                        isStatic={isStatic}
                      />
                    ))}
                  </div>
                </div>

                {/* Right column */}
                <div className="greenhouse-dashboard-screen__col-right">
                  <AlertCard isStatic={isStatic} data={d.alertCard} />
                  <ActivityCard isStatic={isStatic} data={d.activityCard} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
