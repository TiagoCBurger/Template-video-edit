import React from 'react'
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion'
import { tokens } from '@framecraft/core'
import { useSlideUp } from './hooks'
import type { ChartData } from '../types'
import './BarChart.css'

interface BarChartProps {
  isStatic?: boolean
  data: ChartData
}

const CARD_DELAY = 44
const REVEAL_DELAY = 50

const SVG_W = 900
const SVG_H = 280
const PAD_TOP = 24
const PAD_BOTTOM = 4
const CHART_BOTTOM = SVG_H - PAD_BOTTOM

/** Build a smooth cubic-bezier path through points */
function buildSmoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return ''

  let d = `M ${pts[0].x},${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const curr = pts[i]
    const next = pts[i + 1]
    const dx = (next.x - curr.x) * 0.4
    d += ` C ${curr.x + dx},${curr.y} ${next.x - dx},${next.y} ${next.x},${next.y}`
  }
  return d
}

export const BarChart: React.FC<BarChartProps> = ({ isStatic, data }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const headerAnim = useSlideUp(CARD_DELAY, 4)

  const bars = data.bars
  const chartHeight = CHART_BOTTOM - PAD_TOP

  // Map data to SVG points
  const points = bars.map((bar, i) => ({
    x: (i / (bars.length - 1)) * SVG_W,
    y: PAD_TOP + (1 - bar.height) * chartHeight,
  }))

  const linePath = buildSmoothPath(points)
  const areaPath = `${linePath} L ${SVG_W},${CHART_BOTTOM} L 0,${CHART_BOTTOM} Z`

  // Reveal animation — clip from left to right
  const revealProgress = isStatic
    ? 1
    : spring({
        frame: frame - REVEAL_DELAY,
        fps,
        config: { damping: 22, stiffness: 30, mass: 1.2 },
      })

  const clipX = revealProgress * SVG_W

  // Dot spring (individual dots pop in as the line reaches them)
  const dotSprings = bars.map((_, i) => {
    const xFraction = i / (bars.length - 1)
    // Dot appears when the reveal reaches its x position
    const dotFrame = frame - REVEAL_DELAY - 6
    const dotP = isStatic
      ? 1
      : interpolate(dotFrame, [xFraction * 40, xFraction * 40 + 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
    return dotP
  })

  // Find highlighted bar index and its position
  const highlightedIdx = bars.findIndex((b) => b.highlighted)

  return (
    <div
      className="monetra-dashboard-screen__chart"
      style={isStatic ? undefined : headerAnim}
    >
      <div className="monetra-dashboard-screen__chart-glow" />

      <div className="monetra-dashboard-screen__chart-header">
        <div>
          <h3 className="monetra-dashboard-screen__chart-title">{data.title}</h3>
          <div className="monetra-dashboard-screen__chart-total">{data.totalValue}</div>
        </div>
        <div className="monetra-dashboard-screen__chart-controls">
          <div className="monetra-dashboard-screen__chart-toggle">
            <span className="monetra-dashboard-screen__chart-toggle-active">Income</span>
            <span className="monetra-dashboard-screen__chart-toggle-item">Expenses</span>
          </div>
          <span className="monetra-dashboard-screen__chart-period">Yearly</span>
        </div>
      </div>

      {/* Area chart SVG */}
      <div className="monetra-dashboard-screen__chart-area">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          preserveAspectRatio="none"
          className="monetra-dashboard-screen__chart-svg"
        >
          <defs>
            {/* Area gradient fill */}
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={tokens.color.brand} stopOpacity="0.35" />
              <stop offset="100%" stopColor={tokens.color.brand} stopOpacity="0.02" />
            </linearGradient>
            {/* Clip rect for reveal */}
            <clipPath id="revealClip">
              <rect x="0" y="0" width={clipX} height={SVG_H} />
            </clipPath>
            {/* Glow filter for the line */}
            <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Horizontal grid lines */}
          {[0.25, 0.5, 0.75].map((frac) => {
            const y = PAD_TOP + (1 - frac) * chartHeight
            return (
              <line
                key={frac}
                x1={0}
                y1={y}
                x2={SVG_W}
                y2={y}
                stroke={tokens.color.border}
                strokeWidth={1}
                strokeDasharray="6 4"
                opacity={0.4}
              />
            )
          })}

          {/* Clipped group for reveal animation */}
          <g clipPath="url(#revealClip)">
            {/* Filled area */}
            <path d={areaPath} fill="url(#areaGrad)" />

            {/* Line stroke with glow */}
            <path
              d={linePath}
              fill="none"
              stroke={tokens.color.brand}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#lineGlow)"
            />

            {/* Data points */}
            {points.map((pt, i) => {
              const dp = dotSprings[i]
              const isHighlighted = i === highlightedIdx
              const r = isHighlighted ? 7 : 5
              return (
                <g key={i}>
                  {/* Outer glow ring for highlighted */}
                  {isHighlighted && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={r + 6}
                      fill="none"
                      stroke={tokens.color.brand}
                      strokeWidth={2}
                      opacity={dp * 0.3}
                    />
                  )}
                  {/* Dot */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={r * dp}
                    fill={isHighlighted ? tokens.color.brand : tokens.color.surfaceElevated}
                    stroke={tokens.color.brand}
                    strokeWidth={2.5}
                  />
                </g>
              )
            })}

            {/* Tooltip for highlighted point */}
            {highlightedIdx >= 0 && bars[highlightedIdx].value && (
              <g>
                {/* Vertical dashed line */}
                <line
                  x1={points[highlightedIdx].x}
                  y1={points[highlightedIdx].y + 10}
                  x2={points[highlightedIdx].x}
                  y2={CHART_BOTTOM}
                  stroke={tokens.color.brand}
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                  opacity={dotSprings[highlightedIdx] * 0.5}
                />
                {/* Tooltip background */}
                <rect
                  x={points[highlightedIdx].x - 52}
                  y={points[highlightedIdx].y - 36}
                  width={104}
                  height={26}
                  rx={8}
                  fill={tokens.color.brand}
                  opacity={dotSprings[highlightedIdx]}
                />
                {/* Tooltip text */}
                <text
                  x={points[highlightedIdx].x}
                  y={points[highlightedIdx].y - 19}
                  textAnchor="middle"
                  fill={tokens.color.surfaceDark}
                  fontSize={13}
                  fontWeight={700}
                  fontFamily="var(--font-body)"
                  opacity={dotSprings[highlightedIdx]}
                >
                  {bars[highlightedIdx].value}
                </text>
              </g>
            )}
          </g>
        </svg>

        {/* X-axis labels (HTML for crisp text) */}
        <div className="monetra-dashboard-screen__chart-labels">
          {bars.map((bar, i) => (
            <span
              key={i}
              className={`monetra-dashboard-screen__chart-label${bar.highlighted ? ' monetra-dashboard-screen__chart-label--highlighted' : ''}`}
            >
              {bar.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
