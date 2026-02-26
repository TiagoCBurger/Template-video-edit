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
import { Sidebar } from '../../../screens/MonetraDashboard/components/Sidebar'
import { TopBar } from '../../../screens/MonetraDashboard/components/TopBar'
import { WalletCard } from '../../../screens/MonetraDashboard/components/WalletCard'
import { StatCard } from '../../../screens/MonetraDashboard/components/StatCard'
import { BarChart } from '../../../screens/MonetraDashboard/components/BarChart'
import { RightPanel } from '../../../screens/MonetraDashboard/components/RightPanel'
import { DEFAULT_MONETRA_DATA } from '../../../screens/MonetraDashboard/types'
import type { MonetraDashboardData } from '../../../screens/MonetraDashboard/types'

/* ── Camera constants (StatCards grid center in 1920×1080 layout) ── */
const STATS_CX = 1050
const STATS_CY = 340
const TARGET_TX = 960 - STATS_CX   // -90
const TARGET_TY = 540 - STATS_CY   //  200
const CAMERA_DELAY = 4
const START_ZOOM = 1.4
const ZOOM_SCALE = 1.9

/* ── Stat card animation delays (staggered after fade-in) ── */
const STAT_BASE_DELAY = 50
const STAT_STAGGER = 7

export interface StatCardsCloseupProps {
  data?: Partial<MonetraDashboardData>
}

export const StatCardsCloseup: React.FC<StatCardsCloseupProps> = ({ data: dataOverride }) => {
  useFonts()
  const d: MonetraDashboardData = { ...DEFAULT_MONETRA_DATA, ...dataOverride }
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()

  // Slow zoom spring
  const zoom = spring({
    frame: frame - CAMERA_DELAY,
    fps,
    config: { damping: 34, stiffness: 18, mass: 1.8 },
  })

  const S = START_ZOOM + zoom * (ZOOM_SCALE - START_ZOOM)
  const tx = TARGET_TX
  const ty = TARGET_TY

  // Entrada: fade-in + scale (60 frames = 2s)
  const INTRO_END = 60
  const fadeIn = interpolate(frame, [0, INTRO_END], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  })
  const entryScale = interpolate(frame, [0, INTRO_END], [1.08, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  })

  // Pan cinematográfico lento
  const panX = interpolate(frame, [0, durationInFrames], [-7, 9], {
    easing: Easing.inOut(Easing.sin),
  })
  const panY = interpolate(frame, [0, durationInFrames], [-4, 5], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateY = interpolate(frame, [0, durationInFrames], [-2, 2], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateX = interpolate(frame, [0, durationInFrames], [1.5, -1.5], {
    easing: Easing.inOut(Easing.sin),
  })

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Background fixo */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 45%, ${tokens.color.surfaceElevated} 0%, ${tokens.color.surface} 100%)`,
        }}
      />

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
            perspective: '800px',
          }}
        >
          <div
            style={{
              transform: `translate(${panX}px, ${panY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
              transformOrigin: 'center center',
              transformStyle: 'preserve-3d',
              maskImage: 'radial-gradient(ellipse 52% 50% at 55% 34%, black 40%, transparent 92%)',
              WebkitMaskImage: 'radial-gradient(ellipse 52% 50% at 55% 34%, black 40%, transparent 92%)',
            }}
          >
            {/* Dashboard 1920×1080 */}
            <div
              style={{
                width: 1920,
                height: 1080,
                background: tokens.color.surface,
                display: 'flex',
                padding: 16,
                gap: 16,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Sidebar — desfocada */}
              <div style={{ filter: 'blur(6px)', flexShrink: 0 }}>
                <Sidebar isStatic navItems={d.navItems} />
              </div>

              {/* Main content */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  minWidth: 0,
                }}
              >
                {/* TopBar — desfocada */}
                <div style={{ filter: 'blur(3px)', flexShrink: 0 }}>
                  <TopBar
                    isStatic
                    brandName={d.brandName}
                    navTabs={d.navTabs}
                    avatarUrl={d.avatarUrl}
                  />
                </div>

                {/* Greeting — desfocada */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 24,
                    filter: 'blur(4px)',
                    flexShrink: 0,
                  }}
                >
                  <div>
                    <h2
                      style={{
                        fontFamily: tokens.font.display,
                        fontSize: tokens.fontSize['2xl'],
                        fontWeight: 700,
                        color: tokens.color.onSurface,
                        letterSpacing: '-0.5px',
                        margin: 0,
                      }}
                    >
                      {d.greeting}
                    </h2>
                    <p
                      style={{
                        fontFamily: tokens.font.body,
                        fontSize: tokens.fontSize.sm,
                        color: tokens.color.onSurfaceMuted,
                        margin: '4px 0 0',
                      }}
                    >
                      {d.greetingSubtitle}
                    </p>
                  </div>
                </div>

                {/* Cards row */}
                <div
                  style={{
                    display: 'flex',
                    gap: 16,
                    marginBottom: 24,
                    flexShrink: 0,
                  }}
                >
                  {/* WalletCard — desfocada */}
                  <div style={{ flex: 1, display: 'flex', filter: 'blur(4px)' }}>
                    <WalletCard isStatic data={d.wallet} />
                  </div>

                  {/* StatCards — SHARP, em foco, elevados */}
                  <div
                    style={{
                      flex: 2,
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 16,
                      transform: 'translateZ(200px)',
                      transformStyle: 'preserve-3d',
                      filter: 'drop-shadow(0 35px 70px rgba(0,0,0,0.6)) drop-shadow(0 10px 28px rgba(0,0,0,0.45))',
                    }}
                  >
                    {d.stats.map((stat, i) => (
                      <StatCard
                        key={i}
                        {...stat}
                        delay={STAT_BASE_DELAY + i * STAT_STAGGER}
                      />
                    ))}
                  </div>
                </div>

                {/* BarChart — desfocado */}
                <div style={{ flex: 1, filter: 'blur(5px)', minHeight: 0 }}>
                  <BarChart isStatic data={d.chart} />
                </div>
              </div>

              {/* RightPanel — totalmente desfocado */}
              <div style={{ filter: 'blur(6px)', flexShrink: 0 }}>
                <RightPanel
                  isStatic
                  creditCard={d.creditCard}
                  contacts={d.contacts}
                  quickActions={d.quickActions}
                  transactions={d.transactions}
                />
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 55% 40%, transparent 28%, rgba(0,0,0,0.55) 73%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      {/* Fade from black */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'black',
          opacity: 1 - fadeIn,
        }}
      />
    </AbsoluteFill>
  )
}
