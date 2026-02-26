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

/* ── Camera constants (SmartWallet center in 1920×1080 layout) ── */
const WALLET_CX = 349
const WALLET_CY = 420
const TARGET_TX = 960 - WALLET_CX  // 611
const TARGET_TY = 540 - WALLET_CY  // 120
const CAMERA_DELAY = 4
const START_ZOOM = 1.8   // já começa perto
const ZOOM_SCALE = 2.5   // termina ainda mais perto

export interface SmartWalletCloseupProps {
  data?: Partial<MonetraDashboardData>
}

export const SmartWalletCloseup: React.FC<SmartWalletCloseupProps> = ({ data: dataOverride }) => {
  useFonts()
  const d: MonetraDashboardData = { ...DEFAULT_MONETRA_DATA, ...dataOverride }
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()

  // Slow zoom spring — baixa stiffness e alta massa para movimento lento e suave
  const zoom = spring({
    frame: frame - CAMERA_DELAY,
    fps,
    config: { damping: 38, stiffness: 16, mass: 2.0 },
  })

  // Zoom vai de START_ZOOM a ZOOM_SCALE — começa já perto
  // tx/ty constantes: wallet sempre centralizado desde o frame 0
  const S = START_ZOOM + zoom * (ZOOM_SCALE - START_ZOOM)
  const tx = TARGET_TX
  const ty = TARGET_TY

  // Entrada: 2 segundos (60 frames) de fade-in + scale vindo do preto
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

  // Pan cinematográfico lento — sem panScale para não encolher o dashboard
  const panX = interpolate(frame, [0, durationInFrames], [-8, 10], {
    easing: Easing.inOut(Easing.sin),
  })
  const panY = interpolate(frame, [0, durationInFrames], [-5, 6], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateY = interpolate(frame, [0, durationInFrames], [-3, 3], {
    easing: Easing.inOut(Easing.sin),
  })
  const rotateX = interpolate(frame, [0, durationInFrames], [1.5, -1.5], {
    easing: Easing.inOut(Easing.sin),
  })

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Background fixo — cobre as bordas expostas pelo translate do zoom */}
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
              maskImage: 'radial-gradient(ellipse 38% 52% at 28% 38%, black 35%, transparent 90%)',
              WebkitMaskImage: 'radial-gradient(ellipse 38% 52% at 28% 38%, black 35%, transparent 90%)',
            }}
          >
            {/* Janela do dashboard — 1920×1080 */}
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
              <div style={{ filter: 'blur(5px)', flexShrink: 0 }}>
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
                  {/* WalletCard — SHARP, estática, à frente do dashboard */}
                  <div
                    style={{
                      flex: 1,
                      display: 'flex',
                      transform: 'translateZ(220px)',
                      transformStyle: 'preserve-3d',
                      filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.65)) drop-shadow(0 10px 30px rgba(0,0,0,0.45))',
                    }}
                  >
                    <WalletCard isStatic animateBalance counterDelay={65} data={d.wallet} />
                  </div>

                  {/* StatCards — desfocadas, estáticas */}
                  <div
                    style={{
                      flex: 2,
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 16,
                      filter: 'blur(4px)',
                    }}
                  >
                    {d.stats.map((stat, i) => (
                      <StatCard key={i} {...stat} delay={0} isStatic />
                    ))}
                  </div>
                </div>

                {/* BarChart — desfocado */}
                <div style={{ flex: 1, filter: 'blur(5px)', minHeight: 0 }}>
                  <BarChart isStatic data={d.chart} />
                </div>
              </div>

              {/* RightPanel — totalmente desfocado */}
              <div style={{ filter: 'blur(5px)', flexShrink: 0 }}>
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

      {/* Vignette — desfoque suave nas bordas */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      {/* Fade from black — overlay preto que desaparece nos primeiros 2s */}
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
