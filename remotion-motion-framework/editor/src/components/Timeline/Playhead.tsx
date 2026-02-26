import React, { useCallback, useRef, useState } from 'react'
import { useTimelineStore, selectTotalDuration } from '../../store'

interface PlayheadProps {
  seekTo: (frame: number) => void
}

export const Playhead: React.FC<PlayheadProps> = ({ seekTo }) => {
  const currentFrame = useTimelineStore((s) => s.currentFrame)
  const zoom = useTimelineStore((s) => s.zoom)
  const totalDuration = useTimelineStore(selectTotalDuration)
  const [isDragging, setIsDragging] = useState(false)

  const left = currentFrame * zoom

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(true)

      const startX = e.clientX
      const startFrame = currentFrame

      const handleMouseMove = (ev: MouseEvent) => {
        const dx = ev.clientX - startX
        const frameDelta = Math.round(dx / zoom)
        const newFrame = Math.max(
          0,
          Math.min(totalDuration - 1, startFrame + frameDelta),
        )
        seekTo(newFrame)
      }

      const handleMouseUp = () => {
        setIsDragging(false)
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }

      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    },
    [currentFrame, zoom, totalDuration, seekTo],
  )

  return (
    <>
      <div
        className={`playhead ${isDragging ? 'playhead--dragging' : ''}`}
        style={{ left }}
      >
        {/* Draggable handle at top */}
        <div
          className="playhead-handle"
          onMouseDown={handleMouseDown}
        />
        {/* Frame tooltip */}
        {isDragging && (
          <div className="playhead-tooltip">
            F {currentFrame}
          </div>
        )}
      </div>
    </>
  )
}
