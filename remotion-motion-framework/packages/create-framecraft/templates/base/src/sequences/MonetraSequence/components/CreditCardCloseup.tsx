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

/* ── Camera constants (CreditCard center in 1920×1080 layout) ── */
const CARD_CX = 1740
const CARD_CY = 330
const TARGET_TX = 960 - CARD_CX    // -780
const TARGET_TY = 540 - CARD_CY    //  210
const CAMERA_DELAY = 4
const START_ZOOM = 1.8
const ZOOM_SCALE = 2.5

export interface CreditCardCloseupProps {
  data?: Partial<MonetraDashboardData>
}

export const CreditCardCloseup: React.FC<CreditCardCloseupProps> = ({ data: dataOverride }) => {
  useFonts()
  const d: MonetraDashboardData = { ...DEFAULT_MONETRA_DATA, ...dataOverride }
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()

  // Slow zoom spring
  const zoom = spring({
    frame: frame - CAMERA_DELAY,
    fps,
    config: { damping: 40, stiffness: 14, mass: 2.4 },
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
  const entryScale = interpolate(frame, [0, INTRO_END], [1.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  })

  // Pan cinematográfico lento — rotação suave para realçar o 3D do cartão
  const panX = interpolate(frame, [0, durationInFrames], [5, -7], {
    easing: Easing.inOut(Easing.sin),
  })
  const panY = interpolate(frame, [0, durationInFrames], [-4, 5], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateY = interpolate(frame, [0, durationInFrames], [3, -3], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateX = interpolate(frame, [0, durationInFrames], [-1.5, 1.5], {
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
            perspective: '900px',
          }}
        >
          <div
            style={{
              transform: `translate(${panX}px, ${panY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
              transformOrigin: 'center center',
              transformStyle: 'preserve-3d',
              maskImage: 'radial-gradient(ellipse 48% 56% at 85% 34%, black 40%, transparent 92%)',
              WebkitMaskImage: 'radial-gradient(ellipse 48% 56% at 85% 34%, black 40%, transparent 92%)',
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

              {/* Main content — desfocado */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  minWidth: 0,
                  filter: 'blur(5px)',
                }}
              >
                <TopBar
                  isStatic
                  brandName={d.brandName}
                  navTabs={d.navTabs}
                  avatarUrl={d.avatarUrl}
                />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 24,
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

                <div
                  style={{
                    display: 'flex',
                    gap: 16,
                    marginBottom: 24,
                    flexShrink: 0,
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

                <div style={{ flex: 1, minHeight: 0 }}>
                  <BarChart isStatic data={d.chart} />
                </div>
              </div>

              {/* RightPanel — SHARP, com credit card em foco */}
              <div
                style={{
                  flexShrink: 0,
                  transform: 'translateZ(240px)',
                  transformStyle: 'preserve-3d',
                  filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.7)) drop-shadow(0 12px 32px rgba(0,0,0,0.5))',
                }}
              >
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
          background: 'radial-gradient(ellipse at 70% 40%, transparent 25%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.88) 100%)',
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
