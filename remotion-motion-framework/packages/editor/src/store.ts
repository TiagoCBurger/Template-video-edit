import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TimelineClip, SequenceProject } from './types'
import { compositionRegistry } from './registry'
import { presetProjects } from './presets'
import { generateSequenceCode, getSequenceFileName } from './utils/exportSequence'

let clipIdCounter = Date.now()
const nextClipId = () => `clip-${++clipIdCounter}`

const generateProjectId = () =>
  `proj-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

export interface DiskFiles {
  compositions: string[]
  screens: string[]
  sequences: string[]
  projects: string[]
}

const MAX_HISTORY = 50

interface HistoryEntry {
  clips: TimelineClip[]
  trackCount: number
}

interface TimelineState {
  clips: TimelineClip[]
  currentFrame: number
  selectedClipId: string | null
  isPlaying: boolean
  zoom: number
  trackCount: number

  // Undo/Redo
  history: HistoryEntry[]
  historyIndex: number
  undo: () => void
  redo: () => void
  canUndo: () => boolean
  canRedo: () => boolean

  // Project state
  currentProject: SequenceProject | null
  savedProjects: SequenceProject[]
  showProjectModal: boolean

  // Disk state
  diskFiles: DiskFiles
  diskProjects: SequenceProject[]
  diskLoading: boolean

  // Search/filter
  searchQuery: string
  setSearchQuery: (query: string) => void

  setCurrentFrame: (frame: number) => void
  setIsPlaying: (playing: boolean) => void
  setSelectedClip: (id: string | null) => void
  setZoom: (zoom: number) => void

  addClip: (
    compositionId: string,
    trackIndex: number,
    startFrame: number,
  ) => void
  removeClip: (clipId: string) => void
  moveClip: (
    clipId: string,
    newStartFrame: number,
    newTrackIndex: number,
  ) => void
  splitClipAtFrame: (clipId: string, frame: number) => void
  trimClipStart: (clipId: string, newStartFrame: number) => void
  trimClipEnd: (clipId: string, newDuration: number) => void
  duplicateClip: (clipId: string) => void

  // Project actions
  newProject: (name: string) => void
  saveProject: () => Promise<void>
  loadProject: (id: string) => void
  loadDiskProject: (fileName: string) => Promise<void>
  deleteProject: (id: string) => void
  deleteDiskProject: (fileName: string) => Promise<void>
  renameProject: (name: string) => void
  setShowProjectModal: (show: boolean) => void

  // Disk actions
  fetchDiskFiles: () => Promise<void>
  fetchDiskProjects: () => Promise<void>
}

export const useTimelineStore = create<TimelineState>()(
  persist(
    (set, get) => {
      // Push current state to undo history (call before any clip mutation)
      const pushHistory = () => {
        const { clips, trackCount, history, historyIndex } = get()
        // Truncate any redo entries beyond current position
        const trimmed = history.slice(0, historyIndex + 1)
        const entry: HistoryEntry = { clips: [...clips], trackCount }
        const newHistory = [...trimmed, entry].slice(-MAX_HISTORY)
        set({ history: newHistory, historyIndex: newHistory.length - 1 })
      }

      return ({
      clips: [],
      currentFrame: 0,
      selectedClipId: null,
      isPlaying: false,
      zoom: 3,
      trackCount: 3,

      currentProject: null,
      savedProjects: [],
      showProjectModal: false,

      diskFiles: { compositions: [], screens: [], sequences: [], projects: [] },
      diskProjects: [],
      diskLoading: false,

      // Undo/Redo
      history: [],
      historyIndex: -1,

      undo: () => {
        const { history, historyIndex } = get()
        if (historyIndex <= 0) return
        const prev = history[historyIndex - 1]
        set({ clips: prev.clips, trackCount: prev.trackCount, historyIndex: historyIndex - 1 })
      },

      redo: () => {
        const { history, historyIndex } = get()
        if (historyIndex >= history.length - 1) return
        const next = history[historyIndex + 1]
        set({ clips: next.clips, trackCount: next.trackCount, historyIndex: historyIndex + 1 })
      },

      canUndo: () => get().historyIndex > 0,
      canRedo: () => get().historyIndex < get().history.length - 1,

      // Search
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      setCurrentFrame: (frame) => set({ currentFrame: Math.max(0, frame) }),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setSelectedClip: (id) => set({ selectedClipId: id }),
      setZoom: (zoom) => set({ zoom: Math.max(0.5, Math.min(10, zoom)) }),

      addClip: (compositionId, trackIndex, startFrame) => {
        pushHistory()
        const entry = compositionRegistry[compositionId]
        if (!entry) return

        const clip: TimelineClip = {
          id: nextClipId(),
          compositionId,
          trackIndex,
          startFrame: Math.max(0, startFrame),
          durationInFrames: entry.defaultDuration,
          trimStartFrames: 0,
          trimEndFrames: 0,
          name: entry.displayName,
        }

        set((state) => ({ clips: [...state.clips, clip] }))
      },

      removeClip: (clipId) => {
        pushHistory()
        set((state) => ({
          clips: state.clips.filter((c) => c.id !== clipId),
          selectedClipId:
            state.selectedClipId === clipId ? null : state.selectedClipId,
        }))
      },

      moveClip: (clipId, newStartFrame, newTrackIndex) => {
        pushHistory()
        set((state) => ({
          clips: state.clips.map((c) =>
            c.id === clipId
              ? {
                  ...c,
                  startFrame: Math.max(0, newStartFrame),
                  trackIndex: Math.max(
                    0,
                    Math.min(state.trackCount - 1, newTrackIndex),
                  ),
                }
              : c,
          ),
        }))
      },

      splitClipAtFrame: (clipId, frame) => {
        pushHistory()
        const state = get()
        const clip = state.clips.find((c) => c.id === clipId)
        if (!clip) return

        const localFrame = frame - clip.startFrame
        if (localFrame <= 0 || localFrame >= clip.durationInFrames) return

        const firstHalf: TimelineClip = {
          ...clip,
          id: nextClipId(),
          durationInFrames: localFrame,
        }

        const secondHalf: TimelineClip = {
          ...clip,
          id: nextClipId(),
          startFrame: frame,
          durationInFrames: clip.durationInFrames - localFrame,
          trimStartFrames: clip.trimStartFrames + localFrame,
        }

        set((state) => ({
          clips: [
            ...state.clips.filter((c) => c.id !== clipId),
            firstHalf,
            secondHalf,
          ],
          selectedClipId: null,
        }))
      },

      trimClipStart: (clipId, newStartFrame) => {
        pushHistory()
        set((state) => ({
          clips: state.clips.map((c) => {
            if (c.id !== clipId) return c
            const delta = newStartFrame - c.startFrame
            const newDuration = c.durationInFrames - delta
            if (newDuration < 10) return c
            return {
              ...c,
              startFrame: newStartFrame,
              durationInFrames: newDuration,
              trimStartFrames: c.trimStartFrames + delta,
            }
          }),
        }))
      },

      trimClipEnd: (clipId, newDuration) => {
        pushHistory()
        set((state) => ({
          clips: state.clips.map((c) => {
            if (c.id !== clipId) return c
            if (newDuration < 10) return c
            return {
              ...c,
              durationInFrames: newDuration,
            }
          }),
        }))
      },

      duplicateClip: (clipId) => {
        pushHistory()
        const state = get()
        const clip = state.clips.find((c) => c.id === clipId)
        if (!clip) return

        const newClip: TimelineClip = {
          ...clip,
          id: nextClipId(),
          startFrame: clip.startFrame + clip.durationInFrames,
        }

        set((state) => ({ clips: [...state.clips, newClip] }))
      },

      // ── Project actions ─────────────────────────────

      newProject: (name) => {
        const project: SequenceProject = {
          id: generateProjectId(),
          name,
          updatedAt: new Date().toISOString(),
          fps: 30,
          width: 1920,
          height: 1080,
          clips: [],
          trackCount: 3,
        }
        set({
          clips: [],
          currentFrame: 0,
          selectedClipId: null,
          isPlaying: false,
          trackCount: 3,
          currentProject: project,
        })
      },

      saveProject: async () => {
        const state = get()
        const now = new Date().toISOString()

        // Build project object
        let project: SequenceProject
        if (state.currentProject) {
          project = {
            ...state.currentProject,
            updatedAt: now,
            clips: state.clips,
            trackCount: state.trackCount,
          }
        } else {
          project = {
            id: generateProjectId(),
            name: 'Untitled Project',
            updatedAt: now,
            fps: 30,
            width: 1920,
            height: 1080,
            clips: state.clips,
            trackCount: state.trackCount,
          }
        }

        // Update local state
        const existing = state.savedProjects.findIndex(
          (p) => p.id === project.id,
        )
        const projects =
          existing >= 0
            ? state.savedProjects.map((p) =>
                p.id === project.id ? project : p,
              )
            : [...state.savedProjects, project]

        set({ currentProject: project, savedProjects: projects })

        // Generate code from the SAME project object used for JSON
        const code = generateSequenceCode(project)
        const seqFileName = getSequenceFileName(project)
        const jsonFileName = toPascalCase(project.name) || 'UntitledProject'

        // Save both to disk in parallel
        const [jsonRes, codeRes] = await Promise.allSettled([
          fetch('/api/save-project', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fileName: jsonFileName, project }),
          }),
          fetch('/api/save-sequence', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fileName: seqFileName, code }),
          }),
        ])

        if (jsonRes.status === 'rejected') {
          console.error('[save] project JSON failed:', jsonRes.reason)
        }
        if (codeRes.status === 'rejected') {
          console.error('[save] sequence code failed:', codeRes.reason)
        }

        // Refresh disk files
        get().fetchDiskFiles()
        get().fetchDiskProjects()
      },

      loadProject: (id) => {
        const state = get()
        // Check presets first
        const preset = presetProjects.find((p) => p.id === id)
        if (preset) {
          const clips = preset.clips.map((c) => ({ ...c, id: nextClipId() }))
          set({
            clips,
            currentFrame: 0,
            selectedClipId: null,
            isPlaying: false,
            trackCount: preset.trackCount,
            currentProject: {
              ...preset,
              clips,
              id: generateProjectId(),
              updatedAt: new Date().toISOString(),
            },
            showProjectModal: false,
          })
          return
        }

        // Check saved projects (local + disk)
        const saved =
          state.savedProjects.find((p) => p.id === id) ||
          state.diskProjects.find((p) => p.id === id)
        if (saved) {
          const clips = saved.clips.map((c) => ({ ...c, id: nextClipId() }))
          set({
            clips,
            currentFrame: 0,
            selectedClipId: null,
            isPlaying: false,
            trackCount: saved.trackCount,
            currentProject: { ...saved, clips },
            showProjectModal: false,
          })
        }
      },

      loadDiskProject: async (fileName) => {
        try {
          const safe = fileName
            .replace('.project.json', '')
            .replace(/[^a-zA-Z0-9_-]/g, '')
          const res = await fetch(`/api/load-project?name=${safe}`)
          if (!res.ok) return

          const project: SequenceProject = await res.json()
          const clips = project.clips.map((c) => ({
            ...c,
            id: nextClipId(),
          }))
          set({
            clips,
            currentFrame: 0,
            selectedClipId: null,
            isPlaying: false,
            trackCount: project.trackCount,
            currentProject: { ...project, clips },
            showProjectModal: false,
          })
        } catch {
          // Failed to load from disk
        }
      },

      deleteProject: (id) => {
        set((state) => {
          const projects = state.savedProjects.filter((p) => p.id !== id)
          const isCurrent = state.currentProject?.id === id
          return {
            savedProjects: projects,
            ...(isCurrent ? { currentProject: null } : {}),
          }
        })
      },

      deleteDiskProject: async (fileName) => {
        const safe = fileName
          .replace('.project.json', '')
          .replace(/[^a-zA-Z0-9_-]/g, '')
        try {
          await fetch('/api/delete-project', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fileName: safe }),
          })
          get().fetchDiskFiles()
          get().fetchDiskProjects()
        } catch {
          // Failed to delete
        }
      },

      renameProject: (name) => {
        set((state) => {
          if (!state.currentProject) return {}
          const updated = { ...state.currentProject, name }
          const projects = state.savedProjects.map((p) =>
            p.id === updated.id ? { ...p, name } : p,
          )
          return { currentProject: updated, savedProjects: projects }
        })
      },

      setShowProjectModal: (show) => set({ showProjectModal: show }),

      // ── Disk actions ────────────────────────────────

      fetchDiskFiles: async () => {
        try {
          set({ diskLoading: true })
          const res = await fetch('/api/src-files')
          if (!res.ok) return
          const data: DiskFiles = await res.json()
          set({ diskFiles: data, diskLoading: false })
        } catch {
          set({ diskLoading: false })
        }
      },

      fetchDiskProjects: async () => {
        try {
          const res = await fetch('/api/projects')
          if (!res.ok) return
          const data: { projects: SequenceProject[] } = await res.json()
          set({ diskProjects: data.projects })
        } catch {
          // Failed to fetch
        }
      },
    })},
    {
      name: 'motion-editor-state',
      partialize: (state) => ({
        clips: state.clips,
        trackCount: state.trackCount,
        zoom: state.zoom,
        currentProject: state.currentProject,
        savedProjects: state.savedProjects,
      }),
    },
  ),
)

function toPascalCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('')
}

export const selectTotalDuration = (state: TimelineState) =>
  Math.max(
    300,
    ...state.clips.map((c) => c.startFrame + c.durationInFrames),
  )

export const selectClipsOnTrack = (
  state: TimelineState,
  trackIndex: number,
) => state.clips.filter((c) => c.trackIndex === trackIndex)
