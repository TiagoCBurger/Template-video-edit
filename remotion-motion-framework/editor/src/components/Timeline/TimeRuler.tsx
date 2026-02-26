import React, { useRef, useEffect, useCallback } from 'react'
import { useTimelineStore, selectTotalDuration } from '../../store'

interface TimeRulerProps {
  scrollLeft: number
  containerWidth: number
  seekTo: (frame: number) => void
}

export const TimeRuler: React.FC<TimeRulerProps> = ({
  scrollLeft,
  containerWidth,
  seekTo,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const zoom = useTimelineStore((s) => s.zoom)
  const totalDuration = useTimelineStore(selectTotalDuration)
  const fps = 30

  const totalWidth = totalDuration * zoom

  // Scrub: click or drag on the ruler to seek
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault()
      const rulerEl = e.currentTarget
      rulerEl.setPointerCapture(e.pointerId)

      const calcFrame = (clientX: number) => {
        const rect = rulerEl.getBoundingClientRect()
        const x = clientX - rect.left + scrollLeft
        return Math.max(0, Math.min(totalDuration - 1, Math.round(x / zoom)))
      }

      seekTo(calcFrame(e.clientX))

      const handlePointerMove = (ev: PointerEvent) => {
        seekTo(calcFrame(ev.clientX))
      }

      const handlePointerUp = () => {
        rulerEl.removeEventListener('pointermove', handlePointerMove)
        rulerEl.removeEventListener('pointerup', handlePointerUp)
      }

      rulerEl.addEventListener('pointermove', handlePointerMove)
      rulerEl.addEventListener('pointerup', handlePointerUp)
    },
    [scrollLeft, zoom, totalDuration, seekTo],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = containerWidth * dpr
    canvas.height = 28 * dpr
    ctx.scale(dpr, dpr)

    ctx.clearRect(0, 0, containerWidth, 28)

    let majorInterval: number
    let minorInterval: number
    if (zoom >= 6) {
      majorInterval = fps
      minorInterval = 1
    } else if (zoom >= 2) {
      majorInterval = fps
      minorInterval = fps / 2
    } else {
      majorInterval = fps * 5
      minorInterval = fps
    }

    const startFrame = Math.floor(scrollLeft / zoom)
    const endFrame = Math.ceil((scrollLeft + containerWidth) / zoom)

    // Minor ticks
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'
    ctx.lineWidth = 1
    for (
      let f = Math.floor(startFrame / minorInterval) * minorInterval;
      f <= endFrame;
      f += minorInterval
    ) {
      if (f < 0) continue
      const x = f * zoom - scrollLeft
      ctx.beginPath()
      ctx.moveTo(x, 20)
      ctx.lineTo(x, 28)
      ctx.stroke()
    }

    // Major ticks + labels
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)'
    ctx.fillStyle = '#94a3b8'
    ctx.font = '10px "JetBrains Mono", monospace'
    ctx.textAlign = 'center'

    for (
      let f = Math.floor(startFrame / majorInterval) * majorInterval;
      f <= endFrame;
      f += majorInterval
    ) {
      if (f < 0) continue
      const x = f * zoom - scrollLeft
      ctx.beginPath()
      ctx.moveTo(x, 12)
      ctx.lineTo(x, 28)
      ctx.stroke()

      const seconds = f / fps
      const label =
        seconds < 60
          ? `${seconds.toFixed(seconds % 1 === 0 ? 0 : 1)}s`
          : `${Math.floor(seconds / 60)}m${Math.floor(seconds % 60)}s`
      ctx.fillText(label, x, 10)
    }
  }, [scrollLeft, containerWidth, zoom, totalDuration])

  return (
    <div
      className="time-ruler"
      style={{ width: totalWidth }}
      onPointerDown={handlePointerDown}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: containerWidth,
          height: 28,
          position: 'sticky',
          left: 0,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
