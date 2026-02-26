import React, { useRef } from 'react'
import type { PlayerRef } from '@remotion/player'
import { Preview } from './components/Preview'
import { CompositionLibrary } from './components/CompositionLibrary'
import { Timeline } from './components/Timeline/Timeline'
import { ProjectBar } from './components/ProjectBar'
import { ProjectListModal } from './components/ProjectListModal'
import { usePlayerSync } from './hooks/usePlayerSync'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

export const EditorApp: React.FC = () => {
  const playerRef = useRef<PlayerRef | null>(null)
  const { seekTo, togglePlayback } = usePlayerSync(playerRef)

  useKeyboardShortcuts({ seekTo, togglePlayback })

  return (
    <div className="editor-layout">
      <ProjectBar />
      <CompositionLibrary />
      <Preview playerRef={playerRef} />
      <div className="editor-timeline-area">
        <Timeline seekTo={seekTo} togglePlayback={togglePlayback} />
      </div>
      <ProjectListModal />
    </div>
  )
}
