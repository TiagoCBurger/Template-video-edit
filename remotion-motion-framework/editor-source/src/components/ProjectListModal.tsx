import React, { useEffect } from 'react'
import { useTimelineStore } from '../store'
import { compositionRegistry } from '../registry'
import { presetProjects } from '../presets'

function formatTimeAgo(iso: string): string {
  if (!iso) return ''
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

function totalFrames(
  clips: { startFrame: number; durationInFrames: number }[],
): number {
  if (clips.length === 0) return 0
  return Math.max(...clips.map((c) => c.startFrame + c.durationInFrames))
}

function displayName(file: string): string {
  return file
    .replace(/\.tsx$/, '')
    .replace(/^.+\//, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
}

function getRegistryEntry(file: string) {
  const id = file.replace(/\.tsx$/, '').replace(/^.+\//, '')
  return compositionRegistry[id] || null
}

export const ProjectListModal: React.FC = () => {
  const showProjectModal = useTimelineStore((s) => s.showProjectModal)
  const setShowProjectModal = useTimelineStore((s) => s.setShowProjectModal)
  const loadProject = useTimelineStore((s) => s.loadProject)
  const loadDiskProject = useTimelineStore((s) => s.loadDiskProject)
  const addClip = useTimelineStore((s) => s.addClip)
  const currentFrame = useTimelineStore((s) => s.currentFrame)
  const savedProjects = useTimelineStore((s) => s.savedProjects)
  const diskProjects = useTimelineStore((s) => s.diskProjects)
  const diskFiles = useTimelineStore((s) => s.diskFiles)
  const deleteProject = useTimelineStore((s) => s.deleteProject)
  const deleteDiskProject = useTimelineStore((s) => s.deleteDiskProject)
  const fetchDiskFiles = useTimelineStore((s) => s.fetchDiskFiles)
  const fetchDiskProjects = useTimelineStore((s) => s.fetchDiskProjects)

  // Refresh all disk data when modal opens
  useEffect(() => {
    if (showProjectModal) {
      fetchDiskFiles()
      fetchDiskProjects()
    }
  }, [showProjectModal, fetchDiskFiles, fetchDiskProjects])

  if (!showProjectModal) return null

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) setShowProjectModal(false)
  }

  const handleAddComposition = (compositionId: string, duration: number) => {
    addClip(compositionId, 0, currentFrame)
    setShowProjectModal(false)
  }

  return (
    <div className="project-modal-overlay" onClick={handleOverlayClick}>
      <div className="project-modal">
        <div className="project-modal-header">
          <h2>Open</h2>
          <button
            className="project-modal-close"
            onClick={() => setShowProjectModal(false)}
          >
            &times;
          </button>
        </div>

        <div className="project-modal-body">
          {/* ── Disk Projects (src/sequences/*.project.json) ── */}
          {diskProjects.length > 0 && (
            <div className="project-modal-section">
              <h3 className="project-modal-section-title">
                Projects on Disk
              </h3>
              {diskProjects.map((p) => {
                const baseName = p.name
                  .replace(/[^a-zA-Z0-9]+/g, ' ')
                  .split(' ')
                  .filter(Boolean)
                  .map((w: string) => w[0].toUpperCase() + w.slice(1))
                  .join('')
                const projectFileName = `${baseName}.project.json`

                return (
                  <div key={p.id} className="project-modal-item-row">
                    <button
                      className="project-modal-item"
                      onClick={() => loadDiskProject(projectFileName)}
                    >
                      <span className="project-modal-item-name">
                        {p.name}
                      </span>
                      <span className="project-modal-item-meta">
                        {totalFrames(p.clips)}f &middot; {p.clips.length} clips
                        {p.updatedAt && ` \u00B7 ${formatTimeAgo(p.updatedAt)}`}
                      </span>
                    </button>
                    <button
                      className="project-modal-delete"
                      onClick={() => deleteDiskProject(projectFileName)}
                      title="Delete from disk"
                    >
                      &times;
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {/* ── Compositions (src/compositions/) ── */}
          {diskFiles.compositions.length > 0 && (
            <div className="project-modal-section">
              <h3 className="project-modal-section-title">
                src/compositions/ ({diskFiles.compositions.length})
              </h3>
              {diskFiles.compositions.map((file) => {
                const entry = getRegistryEntry(file)
                return (
                  <button
                    key={file}
                    className="project-modal-item"
                    onClick={() => {
                      if (entry) handleAddComposition(entry.id, entry.defaultDuration)
                    }}
                    disabled={!entry}
                    title={entry ? `Add ${entry.displayName} to timeline` : `${file} (not registered)`}
                  >
                    <span className="project-modal-item-name">
                      <span
                        className="project-modal-item-dot"
                        style={{ background: entry?.color || '#555' }}
                      />
                      {entry?.displayName || displayName(file)}
                    </span>
                    <span className="project-modal-item-meta">
                      {file}
                      {entry && ` \u00B7 ${(entry.defaultDuration / 30).toFixed(1)}s`}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* ── Screens (src/screens/) ── */}
          {diskFiles.screens.length > 0 && (
            <div className="project-modal-section">
              <h3 className="project-modal-section-title">
                src/screens/ ({diskFiles.screens.length})
              </h3>
              {diskFiles.screens.map((file) => {
                const entry = getRegistryEntry(file)
                return (
                  <button
                    key={file}
                    className="project-modal-item"
                    onClick={() => {
                      if (entry) handleAddComposition(entry.id, entry.defaultDuration)
                    }}
                    disabled={!entry}
                    title={entry ? `Add ${entry.displayName} to timeline` : `${file} (not registered)`}
                  >
                    <span className="project-modal-item-name">
                      <span
                        className="project-modal-item-dot"
                        style={{ background: entry?.color || '#555' }}
                      />
                      {entry?.displayName || displayName(file)}
                    </span>
                    <span className="project-modal-item-meta">
                      {file}
                      {entry && ` \u00B7 ${(entry.defaultDuration / 30).toFixed(1)}s`}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* ── Sequences (src/sequences/) ── */}
          {diskFiles.sequences.length > 0 && (
            <div className="project-modal-section">
              <h3 className="project-modal-section-title">
                src/sequences/ ({diskFiles.sequences.length})
              </h3>
              {diskFiles.sequences.map((file) => {
                const entry = getRegistryEntry(file)
                const baseName = file.replace('.tsx', '')
                const hasProject = diskFiles.projects.includes(`${baseName}.project.json`)

                return (
                  <button
                    key={file}
                    className="project-modal-item"
                    onClick={() => {
                      if (hasProject) {
                        loadDiskProject(`${baseName}.project.json`)
                      } else if (entry) {
                        handleAddComposition(entry.id, entry.defaultDuration)
                      }
                    }}
                    disabled={!entry && !hasProject}
                    title={
                      hasProject
                        ? `Open project: ${baseName}`
                        : entry
                          ? `Add ${entry.displayName} to timeline`
                          : `${file} (code only)`
                    }
                  >
                    <span className="project-modal-item-name">
                      <span
                        className="project-modal-item-dot"
                        style={{ background: hasProject ? '#6366f1' : (entry?.color || '#fb923c') }}
                      />
                      {entry?.displayName || displayName(file)}
                      {hasProject && <span className="project-modal-item-badge">project</span>}
                    </span>
                    <span className="project-modal-item-meta">
                      {file}
                      {entry && ` \u00B7 ${(entry.defaultDuration / 30).toFixed(1)}s`}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* ── Presets ── */}
          <div className="project-modal-section">
            <h3 className="project-modal-section-title">Presets</h3>
            {presetProjects.map((p) => (
              <button
                key={p.id}
                className="project-modal-item"
                onClick={() => loadProject(p.id)}
              >
                <span className="project-modal-item-name">
                  <span
                    className="project-modal-item-dot"
                    style={{ background: '#fb923c' }}
                  />
                  {p.name}
                </span>
                <span className="project-modal-item-meta">
                  {totalFrames(p.clips)}f &middot; {p.clips.length} clips
                </span>
              </button>
            ))}
          </div>

          {/* ── Browser Cache ── */}
          {savedProjects.length > 0 && (
            <div className="project-modal-section">
              <h3 className="project-modal-section-title">
                Browser Cache (localStorage)
              </h3>
              {savedProjects.map((p) => (
                <div key={p.id} className="project-modal-item-row">
                  <button
                    className="project-modal-item"
                    onClick={() => loadProject(p.id)}
                  >
                    <span className="project-modal-item-name">{p.name}</span>
                    <span className="project-modal-item-meta">
                      {totalFrames(p.clips)}f &middot;{' '}
                      {formatTimeAgo(p.updatedAt)}
                    </span>
                  </button>
                  <button
                    className="project-modal-delete"
                    onClick={() => deleteProject(p.id)}
                    title="Delete project"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
