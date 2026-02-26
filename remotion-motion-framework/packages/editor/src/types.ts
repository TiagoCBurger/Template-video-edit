import type React from 'react'

export interface TimelineClip {
  id: string
  compositionId: string
  trackIndex: number
  startFrame: number
  durationInFrames: number
  trimStartFrames: number
  trimEndFrames: number
  name: string
}

export type CompositionCategory =
  | 'text-effect'
  | 'dashboard'
  | 'closeup'
  | 'sequence'

export interface CompositionRegistryEntry {
  id: string
  component: React.ComponentType<Record<string, unknown>>
  defaultDuration: number
  displayName: string
  category: CompositionCategory
  color: string
}

export type CompositionRegistry = Record<string, CompositionRegistryEntry>

export interface SequenceProject {
  id: string
  name: string
  updatedAt: string
  fps: number
  width: number
  height: number
  clips: TimelineClip[]
  trackCount: number
}
