import React, { useEffect, useCallback } from 'react'
import { useTimelineStore } from '../store'

interface ContextMenuProps {
  x: number
  y: number
  clipId: string
  onClose: () => void
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  x,
  y,
  clipId,
  onClose,
}) => {
  const currentFrame = useTimelineStore((s) => s.currentFrame)
  const removeClip = useTimelineStore((s) => s.removeClip)
  const splitClipAtFrame = useTimelineStore((s) => s.splitClipAtFrame)
  const duplicateClip = useTimelineStore((s) => s.duplicateClip)
  const clips = useTimelineStore((s) => s.clips)

  const clip = clips.find((c) => c.id === clipId)
  const canSplit =
    clip &&
    currentFrame > clip.startFrame &&
    currentFrame < clip.startFrame + clip.durationInFrames

  useEffect(() => {
    const handleClick = () => onClose()
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('click', handleClick)
    window.addEventListener('keydown', handleEsc)
    return () => {
      window.removeEventListener('click', handleClick)
      window.removeEventListener('keydown', handleEsc)
    }
  }, [onClose])

  const handleSplit = useCallback(() => {
    splitClipAtFrame(clipId, currentFrame)
    onClose()
  }, [splitClipAtFrame, clipId, currentFrame, onClose])

  const handleDelete = useCallback(() => {
    removeClip(clipId)
    onClose()
  }, [removeClip, clipId, onClose])

  const handleDuplicate = useCallback(() => {
    duplicateClip(clipId)
    onClose()
  }, [duplicateClip, clipId, onClose])

  return (
    <div
      className="context-menu"
      style={{ left: x, top: y }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="context-menu-item"
        onClick={handleSplit}
        disabled={!canSplit}
        style={{ opacity: canSplit ? 1 : 0.4 }}
      >
        Split at Playhead
        <span className="context-menu-shortcut">S</span>
      </button>
      <button className="context-menu-item" onClick={handleDuplicate}>
        Duplicate
        <span className="context-menu-shortcut">D</span>
      </button>
      <div className="context-menu-separator" />
      <button
        className="context-menu-item context-menu-item--danger"
        onClick={handleDelete}
      >
        Delete
        <span className="context-menu-shortcut">Del</span>
      </button>
    </div>
  )
}
