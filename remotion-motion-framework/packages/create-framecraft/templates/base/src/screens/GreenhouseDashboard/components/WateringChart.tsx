import React from 'react'
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion'
import { tokens } from '@framecraft/core'

const CHART_DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const CHART_VALS = [38, 65, 29, 92, 51, 18, 74]
const PAD = { t: 12, r: 10, b: 22, l: 28 }

function buildPts(w: number, h: number) {
  const iw = w - PAD.l - PAD.r
  const ih = h - PAD.t - PAD.b
  return CHART_VALS.map((v, i) => ({
    x: PAD.l + (i / (CHART_VALS.length - 1)) * iw,
    y: PAD.t + ih - (v / 100) * ih,
    v,
    day: CHART_DAYS[i],
  }))
}

function buildLine(pts: { x: number; y: number }[]) {
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const cx = (pts[i].x + pts[i + 1].x) / 2
    d += ` C ${cx},${pts[i].y} ${cx},${pts[i + 1].y} ${pts[i + 1].x},${pts[i + 1].y}`
  }
  return d
}

function buildArea(pts: { x: number; y: number }[], h: number) {
  const baseY = h - PAD.b
  return (
    buildLine(pts) +
    ` L ${pts[pts.length - 1].x},${baseY} L ${pts[0].x},${baseY} Z`
  )
}

interface WateringChartProps {
  w: number
  h: number
}

export const WateringChart: React.FC<WateringChartProps> = ({ w, h }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const pts = buildPts(w, h)

  const revealW = interpolate(frame, [0, 65], [0, w], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: 'clamp',
  })

  return (
    <svg width={w} height={h} style={{ overflow: 'visible', display: 'block' }}>
      <defs>
        <clipPath id="actReveal">
          <rect x={0} y={0} width={revealW} height={h + 10} />
        </clipPath>
        <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tokens.color.brand} stopOpacity={0.25} />
          <stop offset="100%" stopColor={tokens.color.brand} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {[0, 50, 100].map((v) => {
        const ih = h - PAD.t - PAD.b
        const y = PAD.t + ih * (1 - v / 100)
        return (
          <g key={v}>
            <line
              x1={PAD.l} y1={y} x2={w - PAD.r} y2={y}
              stroke={tokens.color.border} strokeWidth={1}
              strokeDasharray={v === 0 ? 'none' : '3 3'}
            />
            <text
              x={PAD.l - 4} y={y + 3.5} textAnchor="end"
              fontSize={7} fontFamily={tokens.font.body}
              fill={tokens.color.onSurfaceFaint} fontWeight={600}
            >
              {v}%
            </text>
          </g>
        )
      })}

      {/* THU highlight */}
      {pts
        .filter((p) => p.day === 'THU')
        .map((p) => (
          <rect
            key="thu" x={p.x - 14} y={PAD.t}
            width={28} height={h - PAD.t - PAD.b}
            fill={tokens.color.brand} fillOpacity={0.08} rx={5}
          />
        ))}

      {/* Area + Line */}
      <path d={buildArea(pts, h)} fill="url(#actGrad)" clipPath="url(#actReveal)" />
      <path
        d={buildLine(pts)} fill="none" stroke={tokens.color.brand}
        strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
        clipPath="url(#actReveal)"
      />

      {/* Data points */}
      {pts.map((pt, i) => {
        const arrival = 65 * (i / (pts.length - 1))
        const spr = spring({
          frame: frame - arrival, fps,
          config: { damping: 14, stiffness: 220, mass: 0.5 },
        })
        const isToday = pt.day === 'THU'
        return (
          <g key={pt.day} opacity={spr}>
            {isToday && (
              <circle cx={pt.x} cy={pt.y} r={9} fill={tokens.color.brand} fillOpacity={0.15} />
            )}
            <circle
              cx={pt.x} cy={pt.y} r={isToday ? 4 : 3}
              fill={isToday ? tokens.color.brand : tokens.color.surface}
              stroke={tokens.color.brand} strokeWidth={isToday ? 0 : 1.5}
            />
            {isToday && (
              <text
                x={pt.x} y={pt.y - 11} textAnchor="middle"
                fontSize={8} fontFamily={tokens.font.body}
                fill={tokens.color.brand} fontWeight={800}
              >
                {pt.v}%
              </text>
            )}
          </g>
        )
      })}

      {/* X labels */}
      {pts.map((pt) => (
        <text
          key={pt.day + 'l'} x={pt.x} y={h - 5} textAnchor="middle"
          fontSize={7} fontFamily={tokens.font.body}
          fill={pt.day === 'THU' ? tokens.color.brand : tokens.color.onSurfaceFaint}
          fontWeight={pt.day === 'THU' ? 800 : 600}
        >
          {pt.day}
        </text>
      ))}
    </svg>
  )
}
