import React, { useCallback, useEffect, useMemo } from 'react'
import { compositionRegistry } from '../registry'
import { useTimelineStore } from '../store'
import { presetProjects } from '../presets'
import '../styles/library.css'

function totalFrames(
  clips: { startFrame: number; durationInFrames: number }[],
): number {
  if (clips.length === 0) return 0
  return Math.max(...clips.map((c) => c.startFrame + c.durationInFrames))
}

/** Strip .tsx extension and folder prefix for display */
function displayName(file: string): string {
  return file
    .replace(/\.tsx$/, '')
    .replace(/^.+\//, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
}

/** Check if a file has a registered component */
function isRegistered(file: string): boolean {
  const id = file.replace(/\.tsx$/, '').replace(/^.+\//, '')
  return id in compositionRegistry
}

/** Get registry entry for a file */
function getRegistryEntry(file: string) {
  const id = file.replace(/\.tsx$/, '').replace(/^.+\//, '')
  return compositionRegistry[id] || null
}

export const CompositionLibrary: React.FC = () => {
  const addClip = useTimelineStore((s) => s.addClip)
  const currentFrame = useTimelineStore((s) => s.currentFrame)
  const clips = useTimelineStore((s) => s.clips)
  const trackCount = useTimelineStore((s) => s.trackCount)
  const loadProject = useTimelineStore((s) => s.loadProject)
  const loadDiskProject = useTimelineStore((s) => s.loadDiskProject)

  const diskFiles = useTimelineStore((s) => s.diskFiles)
  const diskProjects = useTimelineStore((s) => s.diskProjects)
  const diskLoading = useTimelineStore((s) => s.diskLoading)
  const fetchDiskFiles = useTimelineStore((s) => s.fetchDiskFiles)
  const fetchDiskProjects = useTimelineStore((s) => s.fetchDiskProjects)
  const searchQuery = useTimelineStore((s) => s.searchQuery)
  const setSearchQuery = useTimelineStore((s) => s.setSearchQuery)
  const undo = useTimelineStore((s) => s.undo)
  const redo = useTimelineStore((s) => s.redo)

  // Fetch files on mount
  useEffect(() => {
    fetchDiskFiles()
    fetchDiskProjects()
  }, [fetchDiskFiles, fetchDiskProjects])

  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault()
        if (e.shiftKey) {
          redo()
        } else {
          undo()
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [undo, redo])

  // Filter function for search
  const matchesSearch = useCallback(
    (name: string) => {
      if (!searchQuery.trim()) return true
      return name.toLowerCase().includes(searchQuery.toLowerCase())
    },
    [searchQuery],
  )

  const findAvailableTrack = useCallback(
    (startFrame: number, duration: number): number => {
      for (let t = 0; t < trackCount; t++) {
        const trackClips = clips.filter((c) => c.trackIndex === t)
        const overlaps = trackClips.some(
          (c) =>
            startFrame < c.startFrame + c.durationInFrames &&
            startFrame + duration > c.startFrame,
        )
        if (!overlaps) return t
      }
      return 0
    },
    [clips, trackCount],
  )

  const handleAdd = useCallback(
    (compositionId: string, defaultDuration: number) => {
      const track = findAvailableTrack(currentFrame, defaultDuration)
      addClip(compositionId, track, currentFrame)
    },
    [addClip, currentFrame, findAvailableTrack],
  )

  const handleRefresh = useCallback(() => {
    fetchDiskFiles()
    fetchDiskProjects()
  }, [fetchDiskFiles, fetchDiskProjects])

  const handleLoadDiskProject = useCallback(
    (projectFile: string) => {
      loadDiskProject(projectFile)
    },
    [loadDiskProject],
  )

  return (
    <div className="editor-library">
      <div className="library">
        <div className="library-header">
          <div className="library-title">Source Files</div>
          <button
            className="library-refresh-btn"
            onClick={handleRefresh}
            title="Refresh from disk"
            disabled={diskLoading}
          >
            {diskLoading ? '...' : '\u21BB'}
          </button>
        </div>

        {/* Search */}
        <div style={{ padding: '0 8px 8px' }}>
          <input
            className="library-search"
            type="text"
            placeholder="Search compositions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 10px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 6,
              color: '#e4e4e7',
              fontSize: 12,
              outline: 'none',
            }}
          />
        </div>

        {/* src/compositions/ */}
        <div className="library-category">
          <div className="library-category-label">
            <span className="library-folder-icon">{'\u{1F4C1}'}</span>
            compositions/
            <span className="library-file-count">
              {diskFiles.compositions.length}
            </span>
          </div>
          {diskFiles.compositions.filter((file) => matchesSearch(displayName(file))).map((file) => {
            const entry = getRegistryEntry(file)
            const registered = !!entry
            return (
              <button
                key={file}
                className={`library-item ${registered ? '' : 'library-item-unregistered'}`}
                onClick={() => {
                  if (entry) handleAdd(entry.id, entry.defaultDuration)
                }}
                title={
                  registered
                    ? `Add ${entry!.displayName} to timeline (${(entry!.defaultDuration / 30).toFixed(1)}s)`
                    : `${displayName(file)} (not registered)`
                }
                disabled={!registered}
              >
                <div
                  className="library-item-color"
                  style={{ background: entry?.color || '#555' }}
                />
                <div className="library-item-info">
                  <div className="library-item-name">
                    {entry?.displayName || displayName(file)}
                  </div>
                  <div className="library-item-duration">
                    {file}
                    {entry &&
                      ` \u00B7 ${(entry.defaultDuration / 30).toFixed(1)}s`}
                  </div>
                </div>
              </button>
            )
          })}
          {diskFiles.compositions.length === 0 && (
            <div className="library-empty">No composition files found</div>
          )}
        </div>

        {/* src/screens/ */}
        <div className="library-category">
          <div className="library-category-label">
            <span className="library-folder-icon">{'\u{1F4C1}'}</span>
            screens/
            <span className="library-file-count">
              {diskFiles.screens.length}
            </span>
          </div>
          {diskFiles.screens.filter((file) => matchesSearch(displayName(file))).map((file) => {
            const entry = getRegistryEntry(file)
            const registered = !!entry
            return (
              <button
                key={file}
                className={`library-item ${registered ? '' : 'library-item-unregistered'}`}
                onClick={() => {
                  if (entry) handleAdd(entry.id, entry.defaultDuration)
                }}
                title={
                  registered
                    ? `Add ${entry!.displayName} to timeline`
                    : `${displayName(file)} (not registered)`
                }
                disabled={!registered}
              >
                <div
                  className="library-item-color"
                  style={{ background: entry?.color || '#555' }}
                />
                <div className="library-item-info">
                  <div className="library-item-name">
                    {entry?.displayName || displayName(file)}
                  </div>
                  <div className="library-item-duration">
                    {file}
                    {entry &&
                      ` \u00B7 ${(entry.defaultDuration / 30).toFixed(1)}s`}
                  </div>
                </div>
              </button>
            )
          })}
          {diskFiles.screens.length === 0 && (
            <div className="library-empty">No screen files found</div>
          )}
        </div>

        {/* src/sequences/ */}
        <div className="library-category">
          <div className="library-category-label">
            <span className="library-folder-icon">{'\u{1F4C1}'}</span>
            sequences/
            <span className="library-file-count">
              {diskFiles.sequences.length}
            </span>
          </div>
          {diskFiles.sequences.filter((file) => matchesSearch(displayName(file))).map((file) => {
            const entry = getRegistryEntry(file)
            const registered = !!entry
            const baseName = file.replace('.tsx', '')
            const hasProject = diskFiles.projects.includes(
              `${baseName}.project.json`,
            )
            const diskProject = diskProjects.find(
              (p) =>
                p.name.replace(/[^a-zA-Z0-9]/g, '') ===
                baseName.replace(/[^a-zA-Z0-9]/g, ''),
            )

            return (
              <button
                key={file}
                className={`library-item ${hasProject ? 'library-item-has-project' : ''}`}
                onClick={() => {
                  if (hasProject && diskProject) {
                    // Load project from disk
                    handleLoadDiskProject(`${baseName}.project.json`)
                  } else if (entry) {
                    handleAdd(entry.id, entry.defaultDuration)
                  }
                }}
                title={
                  hasProject
                    ? `Open project: ${baseName}`
                    : registered
                      ? `Add ${entry!.displayName} to timeline`
                      : `${displayName(file)} (code only)`
                }
              >
                <div
                  className="library-item-color"
                  style={{
                    background: hasProject
                      ? '#6366f1'
                      : entry?.color || '#fb923c',
                  }}
                />
                <div className="library-item-info">
                  <div className="library-item-name">
                    {hasProject ? '\u{1F4BE} ' : ''}
                    {entry?.displayName || displayName(file)}
                  </div>
                  <div className="library-item-duration">
                    {file}
                    {hasProject && diskProject
                      ? ` \u00B7 ${diskProject.clips.length} clips \u00B7 ${(totalFrames(diskProject.clips) / 30).toFixed(1)}s`
                      : entry
                        ? ` \u00B7 ${(entry.defaultDuration / 30).toFixed(1)}s`
                        : ''}
                  </div>
                </div>
              </button>
            )
          })}
          {diskFiles.sequences.length === 0 && (
            <div className="library-empty">No sequence files found</div>
          )}
        </div>

        {/* Disk projects without matching sequence files */}
        {diskProjects.filter((p) => {
          const baseName =
            p.name.replace(/[^a-zA-Z0-9]+/g, ' ')
              .split(' ')
              .filter(Boolean)
              .map((w) => w[0].toUpperCase() + w.slice(1))
              .join('')
          return !diskFiles.sequences.includes(`${baseName}.tsx`)
        }).length > 0 && (
          <div className="library-category">
            <div className="library-category-label">
              <span className="library-folder-icon">{'\u{1F4BE}'}</span>
              Saved Projects (disk)
            </div>
            {diskProjects
              .filter((p) => {
                const baseName =
                  p.name.replace(/[^a-zA-Z0-9]+/g, ' ')
                    .split(' ')
                    .filter(Boolean)
                    .map((w) => w[0].toUpperCase() + w.slice(1))
                    .join('')
                return !diskFiles.sequences.includes(`${baseName}.tsx`)
              })
              .map((proj) => {
                const frames = totalFrames(proj.clips)
                return (
                  <button
                    key={proj.id}
                    className="library-item library-item-has-project"
                    onClick={() => {
                      // Find matching project file name
                      const baseName =
                        proj.name.replace(/[^a-zA-Z0-9]+/g, ' ')
                          .split(' ')
                          .filter(Boolean)
                          .map((w) => w[0].toUpperCase() + w.slice(1))
                          .join('')
                      handleLoadDiskProject(`${baseName}.project.json`)
                    }}
                    title={`Open ${proj.name}`}
                  >
                    <div
                      className="library-item-color"
                      style={{ background: '#6366f1' }}
                    />
                    <div className="library-item-info">
                      <div className="library-item-name">
                        {'\u{1F4BE}'} {proj.name}
                      </div>
                      <div className="library-item-duration">
                        {(frames / 30).toFixed(1)}s \u00B7 {frames}f \u00B7{' '}
                        {proj.clips.length} clips
                      </div>
                    </div>
                  </button>
                )
              })}
          </div>
        )}

        {/* Preset sequences */}
        <div className="library-category">
          <div className="library-category-label">
            <span className="library-folder-icon">{'\u2B50'}</span>
            Presets
          </div>
          {presetProjects.map((preset) => {
            const frames = totalFrames(preset.clips)
            return (
              <button
                key={preset.id}
                className="library-item"
                onClick={() => loadProject(preset.id)}
                title={`Open ${preset.name}`}
              >
                <div
                  className="library-item-color"
                  style={{ background: '#fb923c' }}
                />
                <div className="library-item-info">
                  <div className="library-item-name">{preset.name}</div>
                  <div className="library-item-duration">
                    {(frames / 30).toFixed(1)}s \u00B7 {frames}f \u00B7{' '}
                    {preset.clips.length} clips
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
