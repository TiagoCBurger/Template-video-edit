import React from 'react'
import {
  AbsoluteFill,
  interpolate,
  Easing,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'
import { tokens } from '@framecraft/core'
import { useFonts } from '../../../brand/useFonts'

/* ── Types ────────────────────────────────────────────────── */
export interface WordScheduleItem {
  word: string
  start: number
  duration: number
}

export interface FarmFlickerTextProps {
  /** Words to cycle through. Last word stays on screen. */
  words?: WordScheduleItem[]
}

const DEFAULT_WORDS: WordScheduleItem[] = [
  { word: 'MONITOR', start: 14, duration: 14 },
  { word: 'ANALYZE', start: 32, duration: 12 },
  { word: 'PROTECT', start: 48, duration: 12 },
  { word: 'OPTIMIZE', start: 64, duration: 14 },
  { word: 'GROW', start: 82, duration: 9999 },
]

const TRANSITION_FRAMES = 6
const CHROMA_ENTRY_FRAMES = 10
const CHROMA_EXIT_FRAMES = 6

/* ── Single word with chromatic aberration ────────────────── */
interface WordSlotProps {
  word: string
  start: number
  duration: number
}

const WordSlot: React.FC<WordSlotProps> = ({ word, start, duration }) => {
  const frame = useCurrentFrame()
  const localFrame = frame - start
  const isLastWord = duration === 9999
  const end = isLastWord ? Infinity : start + duration

  if (frame < start || frame > end + TRANSITION_FRAMES) return null

  const enterProgress = interpolate(localFrame, [0, TRANSITION_FRAMES], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const exitLocalFrame = localFrame - duration
  const exitProgress = isLastWord
    ? 0
    : interpolate(exitLocalFrame, [0, TRANSITION_FRAMES], [0, 1], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })

  const translateY =
    interpolate(enterProgress, [0, 1], [120, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) +
    interpolate(exitProgress, [0, 1], [0, -120], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })

  const opacity =
    interpolate(enterProgress, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    (1 -
      interpolate(exitProgress, [0, 1], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }))

  // Chromatic aberration — entry
  const entryBlur = interpolate(localFrame, [0, CHROMA_ENTRY_FRAMES], [16, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const entrySeparation = interpolate(localFrame, [0, CHROMA_ENTRY_FRAMES], [12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const entryFringeOpacity = interpolate(localFrame, [0, CHROMA_ENTRY_FRAMES], [0.8, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Chromatic aberration — exit
  const exitBlur = isLastWord
    ? 0
    : interpolate(exitLocalFrame, [0, CHROMA_EXIT_FRAMES], [0, 16], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
  const exitSeparation = isLastWord
    ? 0
    : interpolate(exitLocalFrame, [0, CHROMA_EXIT_FRAMES], [0, 12], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
  const exitFringeOpacity = isLastWord
    ? 0
    : interpolate(exitLocalFrame, [0, CHROMA_EXIT_FRAMES], [0, 0.8], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })

  const blurAmount = Math.max(entryBlur, exitBlur)
  const separation = Math.max(entrySeparation, exitSeparation)
  const fringeOpacity = Math.max(entryFringeOpacity, exitFringeOpacity)
  const fringeBlur = blurAmount * 0.4

  return (
    <div
      style={{
        position: 'absolute',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          color: tokens.color.effectFringeLeft,
          opacity: fringeOpacity,
          transform: `translateX(-${separation}px)`,
          filter: `blur(${fringeBlur}px)`,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {word}
      </span>
      <span
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          color: tokens.color.effectFringeRight,
          opacity: fringeOpacity,
          transform: `translateX(${separation}px)`,
          filter: `blur(${fringeBlur}px)`,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {word}
      </span>
      <span
        style={{
          position: 'relative',
          filter: `blur(${blurAmount}px)`,
          color: tokens.color.onSurface,
        }}
      >
        {word}
      </span>
    </div>
  )
}

export const FarmFlickerText: React.FC<FarmFlickerTextProps> = ({ words = DEFAULT_WORDS }) => {
  useFonts()
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  // Camera: gentle slow zoom-out
  const camScale = interpolate(frame, [0, 60], [1.12, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const sceneOpacity = interpolate(frame, [0, 8], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const fadeOut = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
    easing: Easing.in(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <AbsoluteFill style={{ backgroundColor: tokens.color.surface }}>
      <AbsoluteFill
        style={{
          opacity: sceneOpacity * fadeOut,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ transform: `scale(${camScale})` }}>
          <div
            style={{
              overflow: 'hidden',
              height: 150,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontFamily: tokens.font.display,
                fontSize: 120,
                fontWeight: 900,
                letterSpacing: '-2px',
                color: tokens.color.onSurface,
                lineHeight: 1,
                userSelect: 'none',
                position: 'relative',
                minWidth: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {words.map((item) => (
                <WordSlot
                  key={item.word}
                  word={item.word}
                  start={item.start}
                  duration={item.duration}
                />
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
