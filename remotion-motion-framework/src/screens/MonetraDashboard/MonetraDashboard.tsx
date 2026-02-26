import React from 'react'
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion'
import { tokens } from '@framecraft/core'
import { useFonts } from '../../brand/useFonts'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { WalletCard } from './components/WalletCard'
import { StatCard } from './components/StatCard'
import { BarChart } from './components/BarChart'
import { RightPanel } from './components/RightPanel'
import { MaterialIcon } from './components/MaterialIcon'
import { useSlideUp, useSlideDown } from './components/hooks'
import { DEFAULT_MONETRA_DATA } from './types'
import type { MonetraDashboardProps, MonetraDashboardData } from './types'
import './MonetraDashboard.css'

const BASE_SCALE = 0.82
const STAT_BASE_DELAY = 28
const STAT_STAGGER = 5

export const MonetraDashboard: React.FC<MonetraDashboardProps> = ({
  isStatic,
  data: dataOverride,
}) => {
  useFonts()

  const d: MonetraDashboardData = { ...DEFAULT_MONETRA_DATA, ...dataOverride }

  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  const greetingAnim = useSlideDown(14, 3)
  const searchAnim = useSlideDown(18, 3)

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
    : interpolate(frame, [0, durationInFrames], [1.06, 0.98], {
        easing: Easing.inOut(Easing.quad),
      })
  const panX = isStatic
    ? 0
    : interpolate(frame, [0, durationInFrames], [-25, 20], {
        easing: Easing.inOut(Easing.sin),
      })
  const panY = isStatic
    ? 0
    : interpolate(frame, [0, durationInFrames], [-15, 12], {
        easing: Easing.inOut(Easing.sin),
      })

  return (
    <div className="monetra-dashboard-screen">
      <div
        style={{
          opacity: fadeIn,
          transform: `scale(${BASE_SCALE * panScale * entryScale}) translate(${panX}px, ${panY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <div className="monetra-dashboard-screen__window">
          <Sidebar isStatic={isStatic} navItems={d.navItems} />

          <div className="monetra-dashboard-screen__main">
            <TopBar
              isStatic={isStatic}
              brandName={d.brandName}
              navTabs={d.navTabs}
              avatarUrl={d.avatarUrl}
            />

            {/* Greeting + Search */}
            <div className="monetra-dashboard-screen__greeting">
              <div
                className="monetra-dashboard-screen__greeting-text"
                style={isStatic ? undefined : greetingAnim}
              >
                <h2>{d.greeting}</h2>
                <p>{d.greetingSubtitle}</p>
              </div>
              <div
                className="monetra-dashboard-screen__search"
                style={isStatic ? undefined : searchAnim}
              >
                <MaterialIcon size={18} color={tokens.color.onSurfaceFaint}>search</MaterialIcon>
                <span className="monetra-dashboard-screen__search-text">{d.searchPlaceholder}</span>
              </div>
            </div>

            {/* Wallet + Stat cards row */}
            <div className="monetra-dashboard-screen__cards-row">
              <div className="monetra-dashboard-screen__cards-row-left">
                <WalletCard isStatic={isStatic} data={d.wallet} />
              </div>
              <div className="monetra-dashboard-screen__cards-row-right">
                {d.stats.map((stat, i) => (
                  <StatCard
                    key={i}
                    {...stat}
                    delay={STAT_BASE_DELAY + i * STAT_STAGGER}
                    isStatic={isStatic}
                  />
                ))}
              </div>
            </div>

            {/* Chart */}
            <BarChart isStatic={isStatic} data={d.chart} />
          </div>

          {/* Right panel */}
          <RightPanel
            isStatic={isStatic}
            creditCard={d.creditCard}
            contacts={d.contacts}
            quickActions={d.quickActions}
            transactions={d.transactions}
          />
        </div>
      </div>
    </div>
  )
}
