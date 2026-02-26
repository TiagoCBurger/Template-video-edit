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

/* ── Camera ── */
const CHART_CY = 790                       // centro vertical do chart (header + SVG + labels)
const CHART_LEFT_CX = 450                   // lado esquerdo (Jan)
const CHART_RIGHT_CX = 1100                 // highlighted bar (Aug)
const TARGET_TY = 540 - CHART_CY           // -110  — sobe o chart para o centro
const CAMERA_DELAY = 4
const START_ZOOM = 1.25                     // mais longe — mostra chart inteiro
const ZOOM_SCALE = 1.55                     // zoom final comedido

/* ── Tracking sincronizado com BarChart reveal (REVEAL_DELAY=50, spring ~70fr) ── */
const TRACK_START = 48                      // começa junto com o reveal do chart
const TRACK_END = 140                       // termina quando a spring assenta

export interface RevenueChartCloseupProps {
  data?: Partial<MonetraDashboardData>
}

export const RevenueChartCloseup: React.FC<RevenueChartCloseupProps> = ({ data: dataOverride }) => {
  useFonts()
  const d: MonetraDashboardData = { ...DEFAULT_MONETRA_DATA, ...dataOverride }
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()

  // Slow zoom spring
  const zoom = spring({
    frame: frame - CAMERA_DELAY,
    fps,
    config: { damping: 36, stiffness: 14, mass: 2.2 },
  })

  const S = START_ZOOM + zoom * (ZOOM_SCALE - START_ZOOM)

  /* ── Tracking horizontal: esquerda → direita acompanhando reveal ── */
  const trackProgress = interpolate(
    frame,
    [TRACK_START, TRACK_END],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) },
  )
  const currentCX = CHART_LEFT_CX + trackProgress * (CHART_RIGHT_CX - CHART_LEFT_CX)
  const tx = 960 - currentCX
  const ty = TARGET_TY

  // Fade-in (60 frames = 2s)
  const INTRO_END = 60
  const fadeIn = interpolate(frame, [0, INTRO_END], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  })

  // Float + rotação sutil (sem pan X — tracking cuida)
  const floatY = interpolate(frame, [0, durationInFrames], [3, -3], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateY = interpolate(frame, [0, durationInFrames], [-1.5, 1.5], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateX = interpolate(frame, [0, durationInFrames], [0.8, -0.8], {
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
            perspective: '800px',
          }}
        >
          <div
            style={{
              transform: `translateY(${floatY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
              transformOrigin: 'center center',
              transformStyle: 'preserve-3d',
              maskImage: 'radial-gradient(ellipse 60% 54% at 50% 70%, black 42%, transparent 94%)',
              WebkitMaskImage: 'radial-gradient(ellipse 60% 54% at 50% 70%, black 42%, transparent 94%)',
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
                  minWidth: 0,
                }}
              >
                {/* TopBar — desfocada */}
                <div style={{ filter: 'blur(4px)', flexShrink: 0 }}>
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
                    filter: 'blur(5px)',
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

                {/* Cards row — desfocados */}
                <div
                  style={{
                    display: 'flex',
                    gap: 16,
                    marginBottom: 24,
                    flexShrink: 0,
                    filter: 'blur(4px)',
                  }}
                >
                  <div style={{ flex: 1, display: 'flex' }}>
                    <WalletCard isStatic data={d.wallet} />
                  </div>
                  <div
                    style={{
                      flex: 2,
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 16,
                    }}
                  >
                    {d.stats.map((stat, i) => (
                      <StatCard key={i} {...stat} delay={0} isStatic />
                    ))}
                  </div>
                </div>

                {/* BarChart — SHARP, em foco, elevado */}
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    transform: 'translateZ(180px)',
                    transformStyle: 'preserve-3d',
                    filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.6)) drop-shadow(0 8px 24px rgba(0,0,0,0.4))',
                  }}
                >
                  <BarChart isStatic={false} data={d.chart} />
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
          background: 'radial-gradient(ellipse at 50% 50%, transparent 32%, rgba(0,0,0,0.50) 72%, rgba(0,0,0,0.82) 100%)',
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
