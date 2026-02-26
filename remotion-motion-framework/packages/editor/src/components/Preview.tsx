import React, { useEffect } from 'react'
import { Player, type PlayerRef } from '@remotion/player'
import { DynamicComposition } from '../DynamicComposition'
import { useTimelineStore, selectTotalDuration } from '../store'

interface PreviewProps {
  playerRef: React.RefObject<PlayerRef | null>
}

export const Preview: React.FC<PreviewProps> = ({ playerRef }) => {
  const clips = useTimelineStore((s) => s.clips)
  const totalDuration = useTimelineStore(selectTotalDuration)
  const currentProjectId = useTimelineStore((s) => s.currentProject?.id ?? '')

  // Seek to 0 when project changes
  useEffect(() => {
    const player = playerRef.current
    if (player) {
      player.pause()
      player.seekTo(0)
    }
  }, [currentProjectId, playerRef])

  return (
    <div className="editor-preview">
      <Player
        ref={playerRef as React.RefObject<PlayerRef>}
        component={DynamicComposition}
        durationInFrames={totalDuration}
        fps={30}
        compositionWidth={1920}
        compositionHeight={1080}
        style={{
          width: '100%',
          maxHeight: '100%',
          aspectRatio: '16/9',
          borderRadius: 'var(--ed-radius)',
          overflow: 'hidden',
        }}
        acknowledgeRemotionLicense
      />
      {clips.length === 0 && (
        <div
          style={{
            position: 'absolute',
            color: 'var(--ed-text-faint)',
            fontFamily: 'var(--ed-font-body)',
            fontSize: 14,
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          Click a composition in the library to add it to the timeline
        </div>
      )}
    </div>
  )
}
