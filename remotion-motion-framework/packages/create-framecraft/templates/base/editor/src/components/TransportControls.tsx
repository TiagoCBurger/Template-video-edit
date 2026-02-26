import React from 'react'
import { useTimelineStore, selectTotalDuration } from '../store'

interface TransportControlsProps {
  seekTo: (frame: number) => void
  togglePlayback: () => void
}

function formatTimecode(frame: number, fps: number): string {
  const totalSeconds = frame / fps
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  const frames = Math.floor(frame % fps)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`
}

export const TransportControls: React.FC<TransportControlsProps> = ({
  seekTo,
  togglePlayback,
}) => {
  const currentFrame = useTimelineStore((s) => s.currentFrame)
  const isPlaying = useTimelineStore((s) => s.isPlaying)
  const zoom = useTimelineStore((s) => s.zoom)
  const setZoom = useTimelineStore((s) => s.setZoom)
  const totalDuration = useTimelineStore(selectTotalDuration)

  const fps = 30

  return (
    <div className="transport">
      <button
        className="transport-btn"
        onClick={() => seekTo(0)}
        title="Go to start (Home)"
      >
        {'|<'}
      </button>

      <button
        className="transport-btn"
        onClick={() => seekTo(Math.max(0, currentFrame - 1))}
        title="Previous frame"
      >
        {'<'}
      </button>

      <button
        className="transport-btn transport-btn--play"
        onClick={togglePlayback}
        title="Play/Pause (Space)"
      >
        {isPlaying ? '||' : '\u25B6'}
      </button>

      <button
        className="transport-btn"
        onClick={() => seekTo(Math.min(totalDuration - 1, currentFrame + 1))}
        title="Next frame"
      >
        {'>'}
      </button>

      <button
        className="transport-btn"
        onClick={() => seekTo(totalDuration - 1)}
        title="Go to end (End)"
      >
        {'>|'}
      </button>

      <div className="transport-time">
        {formatTimecode(currentFrame, fps)}
        <span> / {formatTimecode(totalDuration, fps)}</span>
      </div>

      <div className="transport-time" style={{ minWidth: 60 }}>
        <span>F </span>
        {currentFrame}
      </div>

      <div className="transport-zoom">
        <span>Zoom</span>
        <input
          type="range"
          min="0.5"
          max="10"
          step="0.5"
          value={zoom}
          onChange={(e) => setZoom(parseFloat(e.target.value))}
        />
        <span>{zoom.toFixed(1)}x</span>
      </div>
    </div>
  )
}
