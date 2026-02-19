import React from 'react'

export type ThemeVars = Record<string, string>

interface InjectThemeProps {
  vars: ThemeVars
  children: React.ReactNode
}

export const InjectTheme: React.FC<InjectThemeProps> = ({ vars, children }) => {
  const style = Object.entries(vars).reduce(
    (acc, [key, value]) => {
      acc[key] = value
      return acc
    },
    {} as Record<string, string>,
  )

  return <div style={{ ...style, width: '100%', height: '100%' }}>{children}</div>
}
