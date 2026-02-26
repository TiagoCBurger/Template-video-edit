import React, { useState, useRef, useEffect } from 'react'
import { useTimelineStore } from '../store'

export const ProjectBar: React.FC = () => {
  const currentProject = useTimelineStore((s) => s.currentProject)
  const newProject = useTimelineStore((s) => s.newProject)
  const saveProject = useTimelineStore((s) => s.saveProject)
  const renameProject = useTimelineStore((s) => s.renameProject)
  const setShowProjectModal = useTimelineStore((s) => s.setShowProjectModal)

  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [saveStatus, setSaveStatus] = useState<
    'idle' | 'saving' | 'saved' | 'error'
  >('idle')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  useEffect(() => {
    if (saveStatus === 'saved' || saveStatus === 'error') {
      const t = setTimeout(() => setSaveStatus('idle'), 2000)
      return () => clearTimeout(t)
    }
  }, [saveStatus])

  const projectName = currentProject?.name || 'Untitled Project'

  const handleStartEditing = () => {
    setEditName(projectName)
    setIsEditing(true)
  }

  const handleFinishEditing = () => {
    setIsEditing(false)
    const trimmed = editName.trim()
    if (trimmed && trimmed !== projectName) {
      renameProject(trimmed)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleFinishEditing()
    if (e.key === 'Escape') setIsEditing(false)
  }

  const handleNew = () => {
    newProject('Untitled Project')
  }

  const handleSave = async () => {
    setSaveStatus('saving')
    try {
      await saveProject()
      setSaveStatus('saved')
    } catch {
      setSaveStatus('error')
    }
  }

  const statusLabel =
    saveStatus === 'saving'
      ? 'Saving to disk...'
      : saveStatus === 'saved'
        ? 'Saved to disk'
        : saveStatus === 'error'
          ? 'Save failed'
          : currentProject?.updatedAt
            ? 'Saved'
            : ''

  const statusClass =
    saveStatus === 'saved'
      ? 'project-status-success'
      : saveStatus === 'error'
        ? 'project-status-error'
        : ''

  return (
    <div className="project-bar">
      <div className="project-bar-left">
        {isEditing ? (
          <input
            ref={inputRef}
            className="project-name-input"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleFinishEditing}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <button
            className="project-name-display"
            onClick={handleStartEditing}
            title="Click to rename"
          >
            {projectName}
          </button>
        )}
        {statusLabel && (
          <span className={`project-saved-indicator ${statusClass}`}>
            {statusLabel}
          </span>
        )}
      </div>

      <div className="project-bar-actions">
        <button
          className="project-btn"
          onClick={handleNew}
          title="New Project (Ctrl+N)"
        >
          New
        </button>
        <button
          className="project-btn"
          onClick={() => setShowProjectModal(true)}
          title="Open Project"
        >
          Open
        </button>
        <button
          className="project-btn project-btn-primary"
          onClick={handleSave}
          disabled={saveStatus === 'saving'}
          title="Save Project (Ctrl+S)"
        >
          {saveStatus === 'saving' ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  )
}
