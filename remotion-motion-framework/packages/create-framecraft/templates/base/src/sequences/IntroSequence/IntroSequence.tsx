import React from 'react'
import { AbsoluteFill, Series } from 'remotion'
import { TitleScene } from './components/TitleScene'
import { FlickerText } from './components/FlickerText'
import { LetterRevealText } from './components/LetterRevealText'

export const IntroSequence: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={90}>
          <TitleScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={60}>
          <FlickerText />
        </Series.Sequence>
        <Series.Sequence durationInFrames={60}>
          <LetterRevealText />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  )
}
