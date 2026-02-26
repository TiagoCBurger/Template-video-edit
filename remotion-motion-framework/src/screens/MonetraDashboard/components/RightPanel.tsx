import React from 'react'
import { useCurrentFrame, useVideoConfig, spring, Img, staticFile } from 'remotion'
import { tokens } from '@framecraft/core'
import { MaterialIcon } from './MaterialIcon'
import { useSlideRight, useSlideUp, useScaleIn } from './hooks'
import type { CreditCardInfo, QuickAction, ContactData, TransactionData } from '../types'
import './RightPanel.css'

interface RightPanelProps {
  isStatic?: boolean
  creditCard: CreditCardInfo
  contacts: ContactData[]
  quickActions: QuickAction[]
  transactions: TransactionData[]
}

export const RightPanel: React.FC<RightPanelProps> = ({
  isStatic,
  creditCard,
  contacts,
  quickActions,
  transactions,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const panelAnim = useSlideRight(30, 6)
  const cardAnim = useScaleIn(38, 14)
  const btnsAnim = useSlideUp(46, 4)
  const actionsAnim = useSlideUp(52, 4)
  const txAnim = useSlideUp(60, 4)

  return (
    <aside
      className="monetra-dashboard-screen__right"
      style={isStatic ? undefined : panelAnim}
    >
      {/* Quick Send */}
      <div className="monetra-dashboard-screen__quick-send">
        <div className="monetra-dashboard-screen__quick-send-header">
          <h3 className="monetra-dashboard-screen__quick-send-title">Quick Send</h3>
          <span className="monetra-dashboard-screen__quick-send-link">View All</span>
        </div>
        <p className="monetra-dashboard-screen__quick-send-sub">Instantly transfer assets.</p>
        <div className="monetra-dashboard-screen__quick-send-avatars">
          {contacts.map((contact, i) => {
            const p = isStatic
              ? 1
              : spring({
                  frame: frame - (34 + i * 3),
                  fps,
                  config: { damping: 12, stiffness: 120 },
                })
            return (
              <div
                key={i}
                className={`monetra-dashboard-screen__quick-send-avatar${contact.isYou ? ' monetra-dashboard-screen__quick-send-avatar--you' : ''}`}
                style={isStatic ? undefined : { opacity: p, transform: `scale(${0.6 + p * 0.4})` }}
              >
                <div className="monetra-dashboard-screen__quick-send-avatar-circle">
                  {contact.image ? (
                    <Img
                      src={staticFile(contact.image)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                    />
                  ) : (
                    contact.name.charAt(0)
                  )}
                </div>
                <span className="monetra-dashboard-screen__quick-send-avatar-name">
                  {contact.name}
                </span>
              </div>
            )
          })}
          <div className="monetra-dashboard-screen__quick-send-add">
            <MaterialIcon size={20} color={tokens.color.onSurfaceMuted}>add</MaterialIcon>
          </div>
        </div>
      </div>

      {/* Credit Card */}
      <div
        className="monetra-dashboard-screen__credit-card"
        style={isStatic ? undefined : cardAnim}
      >
        <div className="monetra-dashboard-screen__credit-card-gradient" />
        <div className="monetra-dashboard-screen__credit-card-inner">
          <div className="monetra-dashboard-screen__credit-card-top">
            <MaterialIcon size={28} color={tokens.color.brand}>contactless</MaterialIcon>
            <span className="monetra-dashboard-screen__credit-card-network">
              {creditCard.network}
            </span>
          </div>
          <div className="monetra-dashboard-screen__credit-card-number">
            <span className="monetra-dashboard-screen__credit-card-masked">****</span>
            <span className="monetra-dashboard-screen__credit-card-masked">****</span>
            <span>{creditCard.last4a}</span>
            <span>{creditCard.last4b}</span>
          </div>
          <div className="monetra-dashboard-screen__credit-card-bottom">
            <div>
              <div className="monetra-dashboard-screen__credit-card-label">Card Holder</div>
              <div className="monetra-dashboard-screen__credit-card-holder">{creditCard.holderName}</div>
            </div>
            <div>
              <div className="monetra-dashboard-screen__credit-card-label">Expires</div>
              <div className="monetra-dashboard-screen__credit-card-expires">{creditCard.expires}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div
        className="monetra-dashboard-screen__action-btns"
        style={isStatic ? undefined : btnsAnim}
      >
        <div className="monetra-dashboard-screen__action-btn monetra-dashboard-screen__action-btn--primary">
          Deposit <MaterialIcon size={14} color={tokens.color.surfaceDark}>arrow_downward</MaterialIcon>
        </div>
        <div className="monetra-dashboard-screen__action-btn monetra-dashboard-screen__action-btn--secondary">
          Transfer <MaterialIcon size={14} color={tokens.color.onSurface}>arrow_forward</MaterialIcon>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={isStatic ? undefined : actionsAnim}>
        <h3 className="monetra-dashboard-screen__quick-actions-title">Quick Action</h3>
        <div className="monetra-dashboard-screen__quick-actions-grid">
          {quickActions.map((action, i) => {
            const p = isStatic
              ? 1
              : spring({
                  frame: frame - (56 + i * 4),
                  fps,
                  config: { damping: 14, stiffness: 100 },
                })
            return (
              <div
                key={i}
                className="monetra-dashboard-screen__quick-action"
                style={isStatic ? undefined : { opacity: p, transform: `scale(${0.7 + p * 0.3})` }}
              >
                <div className="monetra-dashboard-screen__quick-action-icon">
                  <MaterialIcon size={20} color={tokens.color.onSurface}>{action.icon}</MaterialIcon>
                </div>
                <span className="monetra-dashboard-screen__quick-action-label">{action.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Transactions */}
      <div
        className="monetra-dashboard-screen__transactions"
        style={isStatic ? undefined : txAnim}
      >
        <div className="monetra-dashboard-screen__transactions-header">
          <h3 className="monetra-dashboard-screen__transactions-title">Recent Activity</h3>
          <span className="monetra-dashboard-screen__transactions-link">See All</span>
        </div>
        <div className="monetra-dashboard-screen__transactions-list">
          {transactions.map((tx, i) => {
            const p = isStatic
              ? 1
              : spring({
                  frame: frame - (64 + i * 3),
                  fps,
                  config: { damping: 14, stiffness: 100 },
                })
            return (
              <div
                key={i}
                className="monetra-dashboard-screen__transaction"
                style={isStatic ? undefined : { opacity: p, transform: `translateX(${(1 - p) * 20}px)` }}
              >
                <div className="monetra-dashboard-screen__transaction-icon">
                  <MaterialIcon size={18} color={tokens.color.onSurface}>{tx.icon}</MaterialIcon>
                </div>
                <div className="monetra-dashboard-screen__transaction-info">
                  <span className="monetra-dashboard-screen__transaction-label">{tx.label}</span>
                  <span className="monetra-dashboard-screen__transaction-date">{tx.date}</span>
                </div>
                <span
                  className="monetra-dashboard-screen__transaction-amount"
                  style={{ color: tx.positive ? tokens.color.success : tokens.color.onSurface }}
                >
                  {tx.amount}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
