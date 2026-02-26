import React from 'react'
import {
  AbsoluteFill,
  interpolate,
  Easing,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion'
import { tokens } from '@framecraft/core'
import { useFonts } from '../../../brand/useFonts'

/* ── Types ────────────────────────────────────────────────── */
export interface StatItem {
  value: string
  label: string
  unit: string
}

export interface DataPulseTextProps {
  /** Stat cards to display */
  stats?: StatItem[]
  /** Tagline text below the cards */
  tagline?: string
}

const DEFAULT_STATS: StatItem[] = [
  { value: '24/7', label: 'MONITORING', unit: '' },
  { value: '98.7', label: 'UPTIME', unit: '%' },
  { value: '12', label: 'SENSORS', unit: '+' },
]

const DEFAULT_TAGLINE = 'PRECISION AGRICULTURE — FROM SOIL TO SCREEN'

const CARD_STAGGER = 6
const CARD_DELAYS = [6, 6 + CARD_STAGGER, 6 + CARD_STAGGER * 2]
const TAGLINE_DELAY = 32

/* ── Single stat card ─────────────────────────────────────── */
const StatCard: React.FC<{
  value: string
  label: string
  unit: string
  delay: number
}> = ({ value, label, unit, delay }) => {
  const absoluteFrame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const frame = Math.max(absoluteFrame - delay, 0)

  const cardOpacity = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const cardY = interpolate(frame, [0, 16], [20, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const valueScale = spring({
    frame: Math.max(frame - 4, 0),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.5 },
  })

  const lineScaleX = interpolate(Math.max(frame - 8, 0), [0, 18], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const labelOpacity = interpolate(Math.max(frame - 10, 0), [0, 10], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <div
      style={{
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '36px 48px',
        background: tokens.color.surfaceElevated,
        border: `1px solid ${tokens.color.border}`,
        borderRadius: tokens.radius.xl,
        minWidth: 260,
        boxShadow: '0 4px 30px -5px rgba(0,0,0,0.03)',
      }}
    >
      <div
        style={{
          transform: `scale(${valueScale})`,
          fontFamily: tokens.font.display,
          fontSize: 72,
          fontWeight: 900,
          color: tokens.color.onSurface,
          lineHeight: 1,
          display: 'flex',
          alignItems: 'baseline',
        }}
      >
        <span>{value}</span>
        {unit && (
          <span
            style={{
              fontSize: 36,
              fontWeight: 600,
              color: tokens.color.brand,
              marginLeft: 4,
            }}
          >
            {unit}
          </span>
        )}
      </div>

      <div
        style={{
          width: 40,
          height: 3,
          backgroundColor: tokens.color.brand,
          borderRadius: 2,
          marginTop: 14,
          marginBottom: 12,
          transform: `scaleX(${lineScaleX})`,
          transformOrigin: 'left center',
        }}
      />

      <div
        style={{
          opacity: labelOpacity,
          fontFamily: tokens.font.body,
          fontSize: tokens.fontSize.md,
          fontWeight: 500,
          letterSpacing: '4px',
          color: tokens.color.onSurfaceMuted,
        }}
      >
        {label}
      </div>
    </div>
  )
}

/* ── Bottom tagline ───────────────────────────────────────── */
const Tagline: React.FC<{ delay: number; tagline: string }> = ({ delay, tagline }) => {
  const absoluteFrame = useCurrentFrame()
  const frame = Math.max(absoluteFrame - delay, 0)

  const opacity = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <div
      style={{
        opacity,
        fontFamily: tokens.font.body,
        fontSize: 22,
        fontWeight: 400,
        color: tokens.color.onSurfaceMuted,
        letterSpacing: '2px',
        textAlign: 'center',
      }}
    >
      {tagline}
    </div>
  )
}

export const DataPulseText: React.FC<DataPulseTextProps> = ({
  stats = DEFAULT_STATS,
  tagline = DEFAULT_TAGLINE,
}) => {
  useFonts()
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  const sceneOpacity = interpolate(frame, [0, 8], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const fadeOut = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
    easing: Easing.in(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const camScale = interpolate(frame, [0, durationInFrames], [0.92, 1], {
    easing: Easing.inOut(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const camY = interpolate(frame, [0, durationInFrames], [12, 0], {
    easing: Easing.inOut(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <AbsoluteFill style={{ backgroundColor: tokens.color.surface }}>
      <AbsoluteFill
        style={{
          opacity: sceneOpacity * fadeOut,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${camScale}) translateY(${camY}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 50,
          }}
        >
          <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
            {stats.map((stat, i) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                unit={stat.unit}
                delay={CARD_DELAYS[i]}
              />
            ))}
          </div>

          <Tagline delay={TAGLINE_DELAY} tagline={tagline} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
