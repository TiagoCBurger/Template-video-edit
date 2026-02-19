export const formats = {
  landscape: { width: 1920, height: 1080, fps: 30, name: '16:9 Landscape' },
  square: { width: 1080, height: 1080, fps: 30, name: '1:1 Square' },
  portrait: { width: 1080, height: 1920, fps: 30, name: '9:16 Portrait' },
  wide: { width: 2560, height: 1080, fps: 30, name: '21:9 Wide' },
} as const

export type Format = keyof typeof formats

// Formato padrão do projeto
export const defaultFormat: Format = 'landscape'
