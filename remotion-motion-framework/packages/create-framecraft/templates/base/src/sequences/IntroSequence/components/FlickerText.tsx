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

export interface FlickerTextProps {
  /** Words to cycle through. Last word stays on screen. */
  words?: WordScheduleItem[]
}

const DEFAULT_WORDS: WordScheduleItem[] = [
  { word: 'DESIGN', start: 14, duration: 14 },
  { word: 'BUILD', start: 32, duration: 12 },
  { word: 'CREATE', start: 48, duration: 12 },
  { word: 'SHIP', start: 64, duration: 14 },
  { word: 'LAUNCH', start: 82, duration: 16 },
  { word: 'SCALE', start: 102, duration: 9999 },
]

const TRANSITION_FRAMES = 6
const CHROMA_ENTRY_FRAMES = 10
const CHROMA_EXIT_FRAMES = 6

const ENTRY_DURATION = 26
const EXIT_DURATION = 30
const BLUR_DELAY = 12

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
  const entrySeparation = interpolate(localFrame, [0, CHROMA_ENTRY_FRAMES], [10, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const entryFringeOpacity = interpolate(localFrame, [0, CHROMA_ENTRY_FRAMES], [0.7, 0], {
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
    : interpolate(exitLocalFrame, [0, CHROMA_EXIT_FRAMES], [0, 10], {
        easing: Easing.in(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
  const exitFringeOpacity = isLastWord
    ? 0
    : interpolate(exitLocalFrame, [0, CHROMA_EXIT_FRAMES], [0, 0.7], {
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
      {/* Left fringe */}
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
      {/* Right fringe */}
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
      {/* Main text */}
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

export const FlickerText: React.FC<FlickerTextProps> = ({ words = DEFAULT_WORDS }) => {
  useFonts()
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  const exitStart = durationInFrames - EXIT_DURATION
  const isExiting = frame >= exitStart

  // EXIT
  const exitDistortion = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const exitScale = interpolate(frame, [exitStart, durationInFrames], [1, 12], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const exitRotate = interpolate(frame, [exitStart, durationInFrames], [0, 22], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const exitBlurStart = exitStart + BLUR_DELAY
  const exitBlur = interpolate(frame, [exitBlurStart, durationInFrames], [0, 70], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // ENTRY
  const entryDistortion = interpolate(frame, [0, ENTRY_DURATION], [1, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const entryScale = interpolate(frame, [0, ENTRY_DURATION], [4, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const entryRotate = interpolate(frame, [0, ENTRY_DURATION], [-14, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const entryBlurEnd = ENTRY_DURATION - BLUR_DELAY
  const entryBlur = interpolate(frame, [0, entryBlurEnd], [50, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const entryOpacity = interpolate(frame, [0, 8], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const flashOpacity = interpolate(frame, [durationInFrames - 8, durationInFrames], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Compose
  const sceneScale = isExiting ? exitScale : entryScale
  const sceneRotate = isExiting ? exitRotate : entryRotate
  const sceneBlur = isExiting ? exitBlur : entryBlur
  const distortion = isExiting ? exitDistortion : entryDistortion

  const perspective = interpolate(distortion, [0, 1], [2000, 50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const translateZ = distortion * 650
  const stretchX = interpolate(distortion, [0, 1], [1, 1.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const skewAmount = distortion * 10

  return (
    <AbsoluteFill style={{ backgroundColor: tokens.color.surface }}>
      <AbsoluteFill
        style={{
          opacity: entryOpacity,
          perspective: `${perspective}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            transform: `scale(${sceneScale}) rotate(${sceneRotate}deg) scaleX(${stretchX}) skewX(${skewAmount}deg) translateZ(${translateZ}px)`,
            filter: `blur(${sceneBlur}px)`,
          }}
        >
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
                letterSpacing: '-4px',
                color: tokens.color.onSurface,
                lineHeight: 1,
                userSelect: 'none',
                position: 'relative',
                minWidth: 640,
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

      {/* White flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: tokens.color.onSurface,
          opacity: flashOpacity,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  )
}
