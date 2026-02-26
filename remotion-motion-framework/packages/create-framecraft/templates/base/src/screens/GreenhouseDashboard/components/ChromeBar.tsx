import React from 'react'
import './ChromeBar.css'

export const ChromeBar: React.FC = () => (
  <div className="greenhouse-dashboard-screen__chrome-bar">
    {['#FF5F57', '#FEBC2E', '#28C840'].map((bg) => (
      <div
        key={bg}
        className="greenhouse-dashboard-screen__chrome-dot"
        style={{ background: bg }}
      />
    ))}
  </div>
)
