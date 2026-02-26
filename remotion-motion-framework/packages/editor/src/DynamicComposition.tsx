import React from 'react'
import { AbsoluteFill, Sequence } from 'remotion'
import { compositionRegistry } from './registry'
import { useTimelineStore } from './store'

export const DynamicComposition: React.FC = () => {
  // Read clips directly from store — bypasses Remotion Player inputProps cache
  const clips = useTimelineStore((s) => s.clips)
  const sorted = [...clips].sort((a, b) => a.trackIndex - b.trackIndex)

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {sorted.map((clip) => {
        const entry = compositionRegistry[clip.compositionId]
        if (!entry) return null
        const Component = entry.component

        return (
          <Sequence
            key={clip.id}
            from={clip.startFrame}
            durationInFrames={clip.durationInFrames}
            name={clip.name}
          >
            {clip.trimStartFrames > 0 ? (
              <Sequence
                from={-clip.trimStartFrames}
                durationInFrames={clip.durationInFrames + clip.trimStartFrames}
              >
                <Component />
              </Sequence>
            ) : (
              <Component />
            )}
          </Sequence>
        )
      })}
    </AbsoluteFill>
  )
}
