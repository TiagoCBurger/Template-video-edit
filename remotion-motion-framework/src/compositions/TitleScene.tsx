import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion'
import { tokens, FadeIn, SlideIn, MotionText, GradientText, createBezierEasing, easings } from '@framecraft/core'

const easeOutSmooth = createBezierEasing(easings.easeOutSmooth)

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()

  // frame 0-20: entrada do fundo e título
  // frame 10-30: entrada do subtítulo
  // frame 20-40: entrada da linha decorativa
  // frame durationInFrames-20 até fim: fade out geral

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  )

  // Linha decorativa animada
  const lineWidth = interpolate(frame, [20, 50], [0, 120], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOutSmooth,
  })

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 40%, ${tokens.color.surfaceElevated}, ${tokens.color.surface})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: tokens.spacing.lg,
        opacity: fadeOut,
      }}
    >
      {/* Título principal */}
      <FadeIn duration={20}>
        <MotionText variant="slide-up" style={{ fontFamily: tokens.font.display }}>
          <h1
            style={{
              fontSize: tokens.fontSize['4xl'],
              color: tokens.color.onSurface,
              margin: 0,
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            Motion{' '}
            <GradientText colors={[tokens.color.brand, tokens.color.accent]}>
              Framework
            </GradientText>
          </h1>
        </MotionText>
      </FadeIn>

      {/* Linha decorativa */}
      <div
        style={{
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${tokens.color.brand}, transparent)`,
          borderRadius: tokens.radius.full,
        }}
      />

      {/* Subtítulo */}
      <SlideIn direction="up" delay={10} duration={20}>
        <p
          style={{
            fontSize: tokens.fontSize.lg,
            color: tokens.color.onSurfaceMuted,
            margin: 0,
            fontFamily: tokens.font.body,
            letterSpacing: '0.01em',
          }}
        >
          Professional Motion Design for Digital Products
        </p>
      </SlideIn>
    </AbsoluteFill>
  )
}
