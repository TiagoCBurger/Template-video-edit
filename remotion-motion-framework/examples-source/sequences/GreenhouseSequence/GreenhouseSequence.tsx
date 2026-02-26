import React from 'react'
import { AbsoluteFill, Series } from 'remotion'
import { GreenhouseReveal } from './components/GreenhouseReveal'
import { FarmFlickerText } from './components/FarmFlickerText'
import { ActivityCloseup } from './components/ActivityCloseup'

export const GreenhouseSequence: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={90}>
          <GreenhouseReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={60}>
          <FarmFlickerText />
        </Series.Sequence>
        <Series.Sequence durationInFrames={60}>
          <ActivityCloseup />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  )
}
