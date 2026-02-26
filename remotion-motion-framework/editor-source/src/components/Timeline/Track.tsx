import React from 'react'
import { useTimelineStore } from '../../store'
import { Clip } from './Clip'
import type { TimelineClip } from '../../types'

interface TrackProps {
  trackIndex: number
  clips: TimelineClip[]
  zoom: number
  onSeek: (frame: number) => void
  onContextMenu: (e: React.MouseEvent, clipId: string) => void
}

export const Track: React.FC<TrackProps> = ({
  trackIndex,
  clips,
  zoom,
  onSeek,
  onContextMenu,
}) => {
  const setSelectedClip = useTimelineStore((s) => s.setSelectedClip)

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only seek if clicking on empty track space
    if (e.target === e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const frame = Math.round(x / zoom)
      setSelectedClip(null)
      onSeek(frame)
    }
  }

  return (
    <div className="track" onClick={handleClick}>
      <div className="track-label">Track {trackIndex + 1}</div>
      {clips.map((clip) => (
        <Clip
          key={clip.id}
          clip={clip}
          zoom={zoom}
          onContextMenu={onContextMenu}
        />
      ))}
    </div>
  )
}
