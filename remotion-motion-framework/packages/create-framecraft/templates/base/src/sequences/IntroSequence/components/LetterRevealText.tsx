import React from 'react'
import {
  AbsoluteFill,
  interpolate,
  Easing,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Sequence,
} from 'remotion'
import { tokens } from '@framecraft/core'
import { useFonts } from '../../../brand/useFonts'

const ENTRY_DURATION = 26
const EXIT_DURATION = 30
const BLUR_DELAY = 12

/* ── Animated letter with chromatic aberration ────────────── */
const AnimatedLetter: React.FC<{ char: string; delay: number }> = ({ char, delay }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const localFrame = Math.max(frame - delay, 0)
  const content = char === ' ' ? '\u00A0' : char

  const moveSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.5 },
  })

  const translateY = interpolate(moveSpring, [0, 1], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const opacity = interpolate(localFrame, [0, 10], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const blurAmount = interpolate(localFrame, [0, 16], [20, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const separation = interpolate(localFrame, [0, 20], [12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const fringeOpacity = interpolate(localFrame, [0, 20], [0.75, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const fringeBlur = blurAmount * 0.4

  const sharedFringeStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    opacity: fringeOpacity,
    filter: `blur(${fringeBlur}px)`,
    userSelect: 'none',
    pointerEvents: 'none',
  }

  return (
    <span
      style={{
        display: 'inline-block',
        position: 'relative',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <span
        style={{
          ...sharedFringeStyle,
          color: tokens.color.effectFringeLeft,
          transform: `translateX(-${separation}px)`,
        }}
      >
        {content}
      </span>
      <span
        style={{
          ...sharedFringeStyle,
          color: tokens.color.effectFringeRight,
          transform: `translateX(${separation}px)`,
        }}
      >
        {content}
      </span>
      <span
        style={{
          position: 'relative',
          filter: `blur(${blurAmount}px)`,
          color: tokens.color.onSurface,
        }}
      >
        {content}
      </span>
    </span>
  )
}

export interface LetterRevealTextProps {
  /** The word to reveal letter-by-letter */
  headline?: string
  /** Frames between each letter reveal */
  letterStagger?: number
  /** Frame offset before content starts */
  contentStart?: number
}

export const LetterRevealText: React.FC<LetterRevealTextProps> = ({
  headline: headlineProp = 'PORTFOLIO',
  letterStagger: letterStaggerProp = 2,
  contentStart: contentStartProp = 6,
}) => {
  useFonts()
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  const headline = headlineProp
  const letterStagger = letterStaggerProp
  const contentStart = contentStartProp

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
    <AbsoluteFill
      style={{
        backgroundColor: tokens.color.surface,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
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
            fontFamily: tokens.font.display,
            fontSize: 120,
            fontWeight: 800,
            letterSpacing: '8px',
            lineHeight: 1,
            textAlign: 'center',
          }}
        >
          <Sequence from={contentStart} layout="none">
            {headline.split('').map((char, i) => (
              <div key={i} style={{ display: 'inline-block', paddingBottom: '0.08em' }}>
                <AnimatedLetter char={char} delay={i * letterStagger} />
              </div>
            ))}
          </Sequence>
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
