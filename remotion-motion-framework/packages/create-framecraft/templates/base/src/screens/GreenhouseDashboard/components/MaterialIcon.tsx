import React from 'react'

interface MaterialIconProps {
  children: string
  size?: number
  color?: string
}

export const MaterialIcon: React.FC<MaterialIconProps> = ({
  children,
  size = 24,
  color,
}) => (
  <span
    className="material-icons-round"
    style={{
      fontSize: size,
      color,
      lineHeight: 1,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {children}
  </span>
)
