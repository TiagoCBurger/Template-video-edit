import { useEffect } from 'react'
import { useTimelineStore, selectTotalDuration } from '../store'

interface KeyboardShortcutsOptions {
  seekTo: (frame: number) => void
  togglePlayback: () => void
}

export function useKeyboardShortcuts({
  seekTo,
  togglePlayback,
}: KeyboardShortcutsOptions) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      const state = useTimelineStore.getState()
      const totalDuration = selectTotalDuration(state)
      const isMod = e.ctrlKey || e.metaKey

      // Ctrl/Cmd shortcuts
      if (isMod) {
        switch (e.key.toLowerCase()) {
          case 's': {
            e.preventDefault()
            // saveProject is now async and handles everything
            state.saveProject()
            return
          }
          case 'n':
            e.preventDefault()
            state.newProject('Untitled Project')
            return
        }
      }

      switch (e.key) {
        case ' ':
          e.preventDefault()
          togglePlayback()
          break

        case 'ArrowLeft':
          e.preventDefault()
          seekTo(Math.max(0, state.currentFrame - (e.shiftKey ? 10 : 1)))
          break

        case 'ArrowRight':
          e.preventDefault()
          seekTo(
            Math.min(
              totalDuration - 1,
              state.currentFrame + (e.shiftKey ? 10 : 1),
            ),
          )
          break

        case 'Home':
          e.preventDefault()
          seekTo(0)
          break

        case 'End':
          e.preventDefault()
          seekTo(totalDuration - 1)
          break

        case 'Delete':
        case 'Backspace':
          if (state.selectedClipId) {
            e.preventDefault()
            state.removeClip(state.selectedClipId)
          }
          break

        case 's':
        case 'S':
          if (!isMod && state.selectedClipId) {
            e.preventDefault()
            state.splitClipAtFrame(state.selectedClipId, state.currentFrame)
          }
          break

        case 'd':
        case 'D':
          if (!isMod && state.selectedClipId) {
            e.preventDefault()
            state.duplicateClip(state.selectedClipId)
          }
          break

        case '=':
        case '+':
          e.preventDefault()
          state.setZoom(state.zoom + 0.5)
          break

        case '-':
          e.preventDefault()
          state.setZoom(state.zoom - 0.5)
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [seekTo, togglePlayback])
}
