import React from 'react'
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion'
import { tokens } from '@framecraft/core'
import { useFonts } from '../../../brand/useFonts'
import { ChromeBar } from '../../../screens/GreenhouseDashboard/components/ChromeBar'
import { Sidebar } from '../../../screens/GreenhouseDashboard/components/Sidebar'
import { Header } from '../../../screens/GreenhouseDashboard/components/Header'
import { WeatherCard } from '../../../screens/GreenhouseDashboard/components/WeatherCard'
import { MetricCard } from '../../../screens/GreenhouseDashboard/components/MetricCard'
import { AlertCard } from '../../../screens/GreenhouseDashboard/components/AlertCard'
import { ActivityCard } from '../../../screens/GreenhouseDashboard/components/ActivityCard'
import { DEFAULT_DASHBOARD_DATA } from '../../../screens/GreenhouseDashboard/types'
import type { DashboardData } from '../../../screens/GreenhouseDashboard/types'

/* ── Camera constants ────────────────────────────────────── */
const ACTIVITY_CX = 1420
const ACTIVITY_CY = 711
const TARGET_TX = 960 - ACTIVITY_CX
const TARGET_TY = 540 - ACTIVITY_CY
const CAMERA_DELAY = 5
const ZOOM_SCALE = 2.0
const BASE_SCALE = 0.82

export interface ActivityCloseupProps {
  data?: Partial<DashboardData>
}

export const ActivityCloseup: React.FC<ActivityCloseupProps> = ({ data: dataOverride }) => {
  useFonts()
  const d: DashboardData = { ...DEFAULT_DASHBOARD_DATA, ...dataOverride }
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()

  // Camera spring — zoom-in heavy & smooth
  const zoom = spring({
    frame: frame - CAMERA_DELAY,
    fps,
    config: { damping: 26, stiffness: 48, mass: 1.1 },
  })

  const S = 1 + zoom * (ZOOM_SCALE - 1)
  const tx = zoom * TARGET_TX
  const ty = zoom * TARGET_TY

  // Pan
  const panScale = interpolate(frame, [0, durationInFrames], [1.04, 0.99], {
    easing: Easing.inOut(Easing.quad),
  })
  const panX = interpolate(frame, [0, durationInFrames], [-18, 14], {
    easing: Easing.inOut(Easing.sin),
  })
  const panY = interpolate(frame, [0, durationInFrames], [-10, 8], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateY = interpolate(frame, [0, durationInFrames], [-5, 5], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateX = interpolate(frame, [0, durationInFrames], [2, -2], {
    easing: Easing.inOut(Easing.sin),
  })

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `scale(${S}) translate(${tx}px, ${ty}px)`,
          transformOrigin: '50% 50%',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background: `radial-gradient(ellipse at 50% 45%, ${tokens.color.surfaceElevated} 0%, ${tokens.color.surface} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: tokens.font.body,
            overflow: 'hidden',
            perspective: '700px',
          }}
        >
          <div
            style={{
              transform: `scale(${BASE_SCALE * panScale}) translate(${panX}px, ${panY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
              transformOrigin: 'center center',
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              style={{
                width: 1920,
                height: 1120,
                borderRadius: 24,
                overflow: 'hidden',
                boxShadow:
                  '0 25px 80px -12px rgba(0,0,0,0.12), 0 4px 20px rgba(0,0,0,0.04)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* ChromeBar — blurred background */}
              <div style={{ filter: 'blur(2px)' }}>
                <ChromeBar />
              </div>

              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  background: tokens.color.surface,
                }}
              >
                {/* Sidebar — full blur */}
                <div style={{ filter: 'blur(5px)', flexShrink: 0 }}>
                  <Sidebar isStatic logoIcon={d.logoIcon} navItems={d.navItems} />
                </div>

                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                  }}
                >
                  {/* Header — slight blur */}
                  <div style={{ filter: 'blur(2px)', flexShrink: 0 }}>
                    <Header
                      isStatic
                      title={d.title}
                      searchPlaceholder={d.searchPlaceholder}
                      avatarUrl={d.avatarUrl}
                    />
                  </div>

                  {/* Content grid */}
                  <div
                    style={{
                      flex: 1,
                      padding: '0 32px 32px 32px',
                      display: 'flex',
                      gap: 24,
                      overflow: 'hidden',
                    }}
                  >
                    {/* Left column — full blur */}
                    <div
                      style={{
                        flex: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 24,
                        filter: 'blur(5px)',
                      }}
                    >
                      <WeatherCard isStatic data={d.heroCard} />
                      <div style={{ display: 'flex', gap: 24 }}>
                        {d.metrics.map((metric, i) => (
                          <MetricCard
                            key={i}
                            icon={metric.icon}
                            label={metric.label}
                            value={metric.value}
                            unit={metric.unit}
                            desc={metric.desc}
                            delay={0}
                            isStatic
                          />
                        ))}
                      </div>
                    </div>

                    {/* Right column */}
                    <div
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 24,
                      }}
                    >
                      {/* AlertCard — mild blur */}
                      <div style={{ filter: 'blur(3px)' }}>
                        <AlertCard isStatic data={d.alertCard} />
                      </div>
                      {/* ActivityCard — SHARP (focus) */}
                      <ActivityCard data={d.activityCard} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
