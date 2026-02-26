import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion'
import { tokens } from '@framecraft/core'
import { GreenhouseDashboard } from '../../../screens/GreenhouseDashboard'
import type { DashboardData } from '../../../screens/GreenhouseDashboard'

/* ── Camera math ────────────────────────────────────────────
   Dashboard (1920x1120) renders at effective scale ~0.867
   AlertCard center in composition: (1491, 279)
   To bring to composition center (960, 540):
     TARGET_TX = 960 - 1491 = -531
     TARGET_TY = 540 - 279  =  261
   ────────────────────────────────────────────────────────── */
const ALERT_CX = 1491
const ALERT_CY = 279
const COMP_CX = 960
const COMP_CY = 540
const TARGET_TX = COMP_CX - ALERT_CX
const TARGET_TY = COMP_CY - ALERT_CY
const ZOOM_SCALE = 2.2
const CAMERA_DELAY = 5

export interface CriticalAlertCloseupProps {
  data?: Partial<DashboardData>
}

export const CriticalAlertCloseup: React.FC<CriticalAlertCloseupProps> = ({ data }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Camera spring — heavy & smooth, no bounce
  const zoom = spring({
    frame: frame - CAMERA_DELAY,
    fps,
    config: { damping: 26, stiffness: 48, mass: 1.1 },
  })

  const S = 1 + zoom * (ZOOM_SCALE - 1)
  const tx = zoom * TARGET_TX
  const ty = zoom * TARGET_TY

  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: tokens.color.surface }}>
      <AbsoluteFill
        style={{
          transform: `scale(${S}) translate(${tx}px, ${ty}px)`,
          transformOrigin: '50% 50%',
        }}
      >
        <GreenhouseDashboard data={data} />
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
