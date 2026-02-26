import React from 'react'
import {
  AbsoluteFill,
  interpolate,
  Easing,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion'
import { tokens } from '@framecraft/core'
import { useFonts } from '../../../brand/useFonts'

/* ── Timeline constants ──────────────────────────────────── */
const GH_START = 6
const LETTER_STAGGER = 2
const GH_EXIT_START = 40
const GH_EXIT_END = 48
const MS_ENTER_START = 42
const MS_ENTER_END = 52
const CAM_EASE_START = 56
const CAM_EASE_END = 72
const CLIP_H = 130

const TEXT_STYLE: React.CSSProperties = {
  fontFamily: tokens.font.display,
  fontSize: 100,
  fontWeight: 900,
  letterSpacing: '4px',
  lineHeight: 1,
  userSelect: 'none',
  whiteSpace: 'nowrap',
}

/* ── Animated letter (GREENHOUSE reveal) ──────────────────── */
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

  const separation = interpolate(localFrame, [0, 20], [14, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const fringeOpacity = interpolate(localFrame, [0, 20], [0.85, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const fringeBlur = blurAmount * 0.4

  const sharedFringe: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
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
          ...sharedFringe,
          color: tokens.color.effectFringeLeft,
          opacity: fringeOpacity,
          transform: `translateX(-${separation}px)`,
        }}
      >
        {content}
      </span>
      <span
        style={{
          ...sharedFringe,
          color: tokens.color.effectFringeRight,
          opacity: fringeOpacity * 0.7,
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

export interface GreenhouseRevealProps {
  /** First word (revealed letter-by-letter, then exits up) */
  firstText?: string
  /** Second word/phrase (slides in from below) */
  secondText?: string
}

export const GreenhouseReveal: React.FC<GreenhouseRevealProps> = ({
  firstText = 'GREENHOUSE',
  secondText = 'MONITORING SYSTEM',
}) => {
  useFonts()
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  const headline = firstText

  // GREENHOUSE exit
  const ghExitY = interpolate(frame, [GH_EXIT_START, GH_EXIT_END], [0, -CLIP_H], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const ghExitOp = interpolate(frame, [GH_EXIT_START, GH_EXIT_END], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const showGH = frame < GH_EXIT_END + 2

  // MONITORING SYSTEM entry
  const msEntryY = interpolate(frame, [MS_ENTER_START, MS_ENTER_END], [CLIP_H, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const msEntryOp = interpolate(frame, [MS_ENTER_START, MS_ENTER_END], [0, 1], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Chromatic aberration on MONITORING SYSTEM
  const msChromaLocal = Math.max(frame - MS_ENTER_START, 0)
  const msBlur = interpolate(msChromaLocal, [0, 14], [16, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const msSep = interpolate(msChromaLocal, [0, 14], [12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const msFringeOp = interpolate(msChromaLocal, [0, 14], [0.8, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const msFringeBlur = msBlur * 0.4

  const showMS = frame >= MS_ENTER_START - 1

  // Camera
  const camScale = interpolate(frame, [CAM_EASE_START, CAM_EASE_END], [1.3, 1], {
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
              height: CLIP_H,
              position: 'relative',
            }}
          >
            {/* GREENHOUSE */}
            {showGH && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `translateY(${ghExitY}px)`,
                  opacity: ghExitOp,
                }}
              >
                <div style={TEXT_STYLE}>
                  {headline.split('').map((char, i) => (
                    <div
                      key={i}
                      style={{ display: 'inline-block', paddingBottom: '0.08em' }}
                    >
                      <AnimatedLetter char={char} delay={GH_START + i * LETTER_STAGGER} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MONITORING SYSTEM */}
            {showMS && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `translateY(${msEntryY}px)`,
                  opacity: msEntryOp,
                }}
              >
                {/* Left fringe */}
                <div
                  style={{
                    ...TEXT_STYLE,
                    position: 'absolute',
                    color: tokens.color.effectFringeLeft,
                    opacity: msFringeOp,
                    transform: `translateX(-${msSep}px)`,
                    filter: `blur(${msFringeBlur}px)`,
                    pointerEvents: 'none',
                  }}
                >
                  {secondText}
                </div>
                {/* Right fringe */}
                <div
                  style={{
                    ...TEXT_STYLE,
                    position: 'absolute',
                    color: tokens.color.effectFringeRight,
                    opacity: msFringeOp * 0.7,
                    transform: `translateX(${msSep}px)`,
                    filter: `blur(${msFringeBlur}px)`,
                    pointerEvents: 'none',
                  }}
                >
                  {secondText}
                </div>
                {/* Main text */}
                <div
                  style={{
                    ...TEXT_STYLE,
                    color: tokens.color.onSurface,
                    filter: `blur(${msBlur}px)`,
                    position: 'relative',
                  }}
                >
                  {secondText}
                </div>
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
