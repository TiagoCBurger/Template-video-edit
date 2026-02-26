import React from 'react'
import { AbsoluteFill, Series } from 'remotion'
import { FlickerText } from '../IntroSequence/components/FlickerText'
import { MonetraDashboard } from '../../screens/MonetraDashboard'
import { LetterRevealText } from '../IntroSequence/components/LetterRevealText'
import { DataPulseText } from './components/DataPulseText'

/* ── Finance-themed word schedule for FlickerText ────────── */
const FINANCE_WORDS = [
  { word: 'EARN', start: 14, duration: 14 },
  { word: 'SAVE', start: 32, duration: 12 },
  { word: 'INVEST', start: 48, duration: 12 },
  { word: 'TRADE', start: 64, duration: 14 },
  { word: 'GROW', start: 82, duration: 9999 },
]

/* ── Financial stats for DataPulseText ───────────────────── */
const FINANCE_STATS = [
  { value: '$342K', label: 'CASH FLOW', unit: '' },
  { value: '98.7', label: 'GROWTH', unit: '%' },
  { value: '3892', label: 'CLIENTS', unit: '+' },
]

export const MonetraSequence: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        {/* Scene 1: Flicker text — finance action words */}
        <Series.Sequence durationInFrames={120}>
          <FlickerText words={FINANCE_WORDS} />
        </Series.Sequence>

        {/* Scene 2: Full dashboard reveal */}
        <Series.Sequence durationInFrames={200}>
          <MonetraDashboard />
        </Series.Sequence>

        {/* Scene 3: Letter reveal — MONETRA */}
        <Series.Sequence durationInFrames={100}>
          <LetterRevealText headline="MONETRA" />
        </Series.Sequence>

        {/* Scene 4: Data pulse — financial KPIs */}
        <Series.Sequence durationInFrames={180}>
          <DataPulseText
            stats={FINANCE_STATS}
            tagline="DIGITAL FINANCE — YOUR MONEY, YOUR WAY"
          />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  )
}
