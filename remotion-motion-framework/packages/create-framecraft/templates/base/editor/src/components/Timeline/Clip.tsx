import React, { useCallback, useRef, useState } from 'react'
import { useTimelineStore } from '../../store'
import { compositionRegistry } from '../../registry'
import type { TimelineClip } from '../../types'

interface ClipProps {
  clip: TimelineClip
  zoom: number
  onContextMenu: (e: React.MouseEvent, clipId: string) => void
}

export const Clip: React.FC<ClipProps> = ({ clip, zoom, onContextMenu }) => {
  const selectedClipId = useTimelineStore((s) => s.selectedClipId)
  const setSelectedClip = useTimelineStore((s) => s.setSelectedClip)
  const moveClip = useTimelineStore((s) => s.moveClip)
  const trimClipStart = useTimelineStore((s) => s.trimClipStart)
  const trimClipEnd = useTimelineStore((s) => s.trimClipEnd)

  const isSelected = selectedClipId === clip.id
  const entry = compositionRegistry[clip.compositionId]
  const color = entry?.color || '#6366f1'

  const dragRef = useRef<{
    type: 'move' | 'trim-left' | 'trim-right'
    startX: number
    startFrame: number
    startDuration: number
  } | null>(null)

  const [isDragging, setIsDragging] = useState(false)

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, type: 'move' | 'trim-left' | 'trim-right') => {
      e.stopPropagation()
      e.preventDefault()
      setSelectedClip(clip.id)

      dragRef.current = {
        type,
        startX: e.clientX,
        startFrame: clip.startFrame,
        startDuration: clip.durationInFrames,
      }
      setIsDragging(true)

      const handleMouseMove = (ev: MouseEvent) => {
        if (!dragRef.current) return
        const dx = ev.clientX - dragRef.current.startX
        const frameDelta = Math.round(dx / zoom)

        if (dragRef.current.type === 'move') {
          moveClip(
            clip.id,
            Math.max(0, dragRef.current.startFrame + frameDelta),
            clip.trackIndex,
          )
        } else if (dragRef.current.type === 'trim-left') {
          const newStart = Math.max(0, dragRef.current.startFrame + frameDelta)
          trimClipStart(clip.id, newStart)
        } else if (dragRef.current.type === 'trim-right') {
          const newDuration = Math.max(10, dragRef.current.startDuration + frameDelta)
          trimClipEnd(clip.id, newDuration)
        }
      }

      const handleMouseUp = () => {
        dragRef.current = null
        setIsDragging(false)
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }

      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    },
    [clip, zoom, setSelectedClip, moveClip, trimClipStart, trimClipEnd],
  )

  const left = clip.startFrame * zoom
  const width = clip.durationInFrames * zoom

  return (
    <div
      className={`clip ${isSelected ? 'clip--selected' : ''}`}
      style={{
        left,
        width,
        background: `linear-gradient(135deg, ${color}cc, ${color}88)`,
        opacity: isDragging ? 0.85 : 1,
      }}
      onMouseDown={(e) => {
        if (e.button === 2) return
        handleMouseDown(e, 'move')
      }}
      onContextMenu={(e) => {
        e.preventDefault()
        setSelectedClip(clip.id)
        onContextMenu(e, clip.id)
      }}
    >
      <div
        className="clip-handle clip-handle--left"
        onMouseDown={(e) => handleMouseDown(e, 'trim-left')}
      />
      <div className="clip-label">{clip.name}</div>
      <div
        className="clip-handle clip-handle--right"
        onMouseDown={(e) => handleMouseDown(e, 'trim-right')}
      />
    </div>
  )
}
