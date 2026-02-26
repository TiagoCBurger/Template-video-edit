import React from 'react'
import { AbsoluteFill, Series } from 'remotion'
import { TitleScene } from '../compositions/TitleScene'

export const ExampleSequence: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={90}>
          <TitleScene />
        </Series.Sequence>

        {/* Adicione suas cenas aqui */}
        {/*
        <Series.Sequence durationInFrames={120}>
          <OutraCena />
        </Series.Sequence>
        */}
      </Series>
    </AbsoluteFill>
  )
}
