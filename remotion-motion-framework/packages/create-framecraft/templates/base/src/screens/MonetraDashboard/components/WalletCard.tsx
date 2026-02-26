import React from 'react'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useScaleIn, useSlideUp, useCounter } from './hooks'
import type { WalletData } from '../types'
import './WalletCard.css'

interface WalletCardProps {
  isStatic?: boolean
  /** Anima só o contador do saldo, independente de isStatic */
  animateBalance?: boolean
  /** Frame em que o contador começa (padrão: 26) */
  counterDelay?: number
  data: WalletData
}

const DIST_COLORS = [
  'var(--color-accent)',
  'var(--color-brand)',
  'var(--color-brand-light)',
]

export const WalletCard: React.FC<WalletCardProps> = ({
  isStatic,
  animateBalance,
  counterDelay = 26,
  data,
}) => {
  const cardAnim = useScaleIn(16, 5)
  const balanceAnim = useSlideUp(24, 4)
  const barAnim = useSlideUp(32, 3)
  const animatedBalance = useCounter(counterDelay, data.balance, 60)

  return (
    <div
      className="monetra-dashboard-screen__wallet"
      style={isStatic ? undefined : cardAnim}
    >
      <div className="monetra-dashboard-screen__wallet-glow" />

      <div className="monetra-dashboard-screen__wallet-top">
        <div>
          <h3 className="monetra-dashboard-screen__wallet-title">{data.title}</h3>
          <p className="monetra-dashboard-screen__wallet-subtitle">{data.subtitle}</p>
        </div>
        <div className="monetra-dashboard-screen__wallet-add-btn">
          Add <MaterialIcon size={14} color={tokens.color.surfaceDark}>add</MaterialIcon>
        </div>
      </div>

      <div
        className="monetra-dashboard-screen__wallet-balance"
        style={isStatic ? undefined : balanceAnim}
      >
        <span className="monetra-dashboard-screen__wallet-balance-main">
          {isStatic && !animateBalance ? data.balance.toLocaleString() : animatedBalance.toLocaleString()}
        </span>
        <span className="monetra-dashboard-screen__wallet-balance-decimal">{data.balanceDecimal}</span>
        <span className="monetra-dashboard-screen__wallet-currency">{data.currency}</span>
      </div>

      <p className="monetra-dashboard-screen__wallet-total-label">
        <span className="monetra-dashboard-screen__wallet-dot" />
        {data.totalLabel}
      </p>

      <div
        className="monetra-dashboard-screen__wallet-dist"
        style={isStatic ? undefined : barAnim}
      >
        <div className="monetra-dashboard-screen__wallet-dist-header">
          <span>Portfolio Distribution</span>
          <span>100%</span>
        </div>
        <div className="monetra-dashboard-screen__wallet-dist-bar">
          {data.distribution.map((seg, i) => (
            <div
              key={i}
              style={{
                width: `${seg.percent}%`,
                height: '100%',
                background: DIST_COLORS[i % DIST_COLORS.length],
              }}
            />
          ))}
        </div>
        <div className="monetra-dashboard-screen__wallet-dist-labels">
          {data.distribution.map((seg, i) => (
            <div key={i} className="monetra-dashboard-screen__wallet-dist-label">
              <span
                className="monetra-dashboard-screen__wallet-dist-dot"
                style={{ background: DIST_COLORS[i % DIST_COLORS.length] }}
              />
              {seg.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
