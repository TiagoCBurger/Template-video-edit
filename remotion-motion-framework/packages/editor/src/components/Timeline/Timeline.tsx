import React, { useRef, useState, useCallback, useEffect } from 'react'
import { useTimelineStore, selectTotalDuration } from '../../store'
import { TransportControls } from '../TransportControls'
import { ContextMenu } from '../ContextMenu'
import { TimeRuler } from './TimeRuler'
import { Track } from './Track'
import { Playhead } from './Playhead'
import '../../styles/timeline.css'

interface TimelineProps {
  seekTo: (frame: number) => void
  togglePlayback: () => void
}

export const Timeline: React.FC<TimelineProps> = ({
  seekTo,
  togglePlayback,
}) => {
  const zoom = useTimelineStore((s) => s.zoom)
  const clips = useTimelineStore((s) => s.clips)
  const trackCount = useTimelineStore((s) => s.trackCount)
  const totalDuration = useTimelineStore(selectTotalDuration)
  const currentFrame = useTimelineStore((s) => s.currentFrame)
  const isPlaying = useTimelineStore((s) => s.isPlaying)

  const bodyRef = useRef<HTMLDivElement>(null)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [containerWidth, setContainerWidth] = useState(800)

  const [contextMenu, setContextMenu] = useState<{
    x: number
    y: number
    clipId: string
  } | null>(null)

  const totalWidth = totalDuration * zoom

  const handleScroll = useCallback(() => {
    if (bodyRef.current) {
      setScrollLeft(bodyRef.current.scrollLeft)
    }
  }, [])

  useEffect(() => {
    const body = bodyRef.current
    if (!body) return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width)
      }
    })
    observer.observe(body)
    return () => observer.disconnect()
  }, [])

  // Auto-scroll to follow playhead during playback
  useEffect(() => {
    if (!isPlaying || !bodyRef.current) return
    const playheadX = currentFrame * zoom
    const body = bodyRef.current
    const viewStart = body.scrollLeft
    const viewEnd = viewStart + body.clientWidth

    if (playheadX > viewEnd - 100) {
      body.scrollLeft = playheadX - body.clientWidth / 2
    }
  }, [currentFrame, isPlaying, zoom])

  const handleContextMenu = useCallback(
    (e: React.MouseEvent, clipId: string) => {
      setContextMenu({ x: e.clientX, y: e.clientY, clipId })
    },
    [],
  )

  const closeContextMenu = useCallback(() => {
    setContextMenu(null)
  }, [])

  const trackClips = useCallback(
    (trackIndex: number) => clips.filter((c) => c.trackIndex === trackIndex),
    [clips],
  )

  return (
    <div className="timeline">
      <TransportControls seekTo={seekTo} togglePlayback={togglePlayback} />

      <div
        className="timeline-body"
        ref={bodyRef}
        onScroll={handleScroll}
      >
        <div className="timeline-content" style={{ width: totalWidth + 200 }}>
          <TimeRuler scrollLeft={scrollLeft} containerWidth={containerWidth} seekTo={seekTo} />

          {Array.from({ length: trackCount }, (_, i) => (
            <Track
              key={i}
              trackIndex={i}
              clips={trackClips(i)}
              zoom={zoom}
              onSeek={seekTo}
              onContextMenu={handleContextMenu}
            />
          ))}

          <Playhead seekTo={seekTo} />
        </div>
      </div>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          clipId={contextMenu.clipId}
          onClose={closeContextMenu}
        />
      )}
    </div>
  )
}
