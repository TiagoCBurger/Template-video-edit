import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion'
import type { CameraProps } from '../components/Camera/Camera'

type CameraState = Required<Pick<CameraProps, 'x' | 'y' | 'zoom' | 'rotation'>>

// -----------------------------------------------------------------
// Ken Burns
// Zoom lento + pan cinematico ao longo de toda a duracao da cena.
// -----------------------------------------------------------------
interface KenBurnsOptions {
  /** Intensidade geral do movimento. Default: 1 */
  intensity?: number
  /** Direcao do pan: 'right' move para direita, 'left' para esquerda. Default: 'left' */
  direction?: 'left' | 'right'
}

export const useKenBurns = (opts: KenBurnsOptions = {}): CameraState => {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const intensity = opts.intensity ?? 1
  const direction = opts.direction ?? 'left'

  const zoom = interpolate(
    frame,
    [0, durationInFrames],
    [1, 1 + 0.15 * intensity],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  )

  const x = interpolate(
    frame,
    [0, durationInFrames],
    [0, (direction === 'left' ? -1 : 1) * 40 * intensity],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  )

  const y = interpolate(
    frame,
    [0, durationInFrames],
    [0, -10 * intensity],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  )

  return { zoom, x, y, rotation: 0 }
}

// -----------------------------------------------------------------
// Zoom In
// Revela um elemento com zoom dramatico usando spring.
// -----------------------------------------------------------------
interface ZoomInOptions {
  /** Frame de inicio. Default: 0 */
  from?: number
  /** Duracao em frames. Default: 30 */
  duration?: number
  /** Zoom alvo. Default: 1.5 */
  targetZoom?: number
  /** Suavidade do spring: 'gentle' | 'snappy'. Default: 'gentle' */
  feel?: 'gentle' | 'snappy'
}

export const useZoomIn = (opts: ZoomInOptions = {}): CameraState => {
  const frame = useCurrentFrame()
  const from = opts.from ?? 0
  const targetZoom = opts.targetZoom ?? 1.5
  const feel = opts.feel ?? 'gentle'

  const springConfig = feel === 'snappy'
    ? { damping: 30, stiffness: 300, mass: 0.8 }
    : { damping: 20, stiffness: 80, mass: 1 }

  const zoom = spring({
    frame: frame - from,
    fps: 30,
    from: 1,
    to: targetZoom,
    config: springConfig,
  })

  return { zoom, x: 0, y: 0, rotation: 0 }
}

// -----------------------------------------------------------------
// Zoom Out
// Comeca zoomed in e recua para revelar o contexto.
// -----------------------------------------------------------------
interface ZoomOutOptions {
  from?: number
  duration?: number
  /** Zoom inicial (antes do recuo). Default: 1.5 */
  fromZoom?: number
  feel?: 'gentle' | 'snappy'
}

export const useZoomOut = (opts: ZoomOutOptions = {}): CameraState => {
  const frame = useCurrentFrame()
  const from = opts.from ?? 0
  const fromZoom = opts.fromZoom ?? 1.5
  const feel = opts.feel ?? 'gentle'

  const springConfig = feel === 'snappy'
    ? { damping: 30, stiffness: 300, mass: 0.8 }
    : { damping: 20, stiffness: 80, mass: 1 }

  const zoom = spring({
    frame: frame - from,
    fps: 30,
    from: fromZoom,
    to: 1,
    config: springConfig,
  })

  return { zoom, x: 0, y: 0, rotation: 0 }
}

// -----------------------------------------------------------------
// Pan
// Move a camera em uma direcao.
// -----------------------------------------------------------------
interface PanOptions {
  from?: number
  duration?: number
  /** Distancia em px. Default: 200 */
  distance?: number
  direction?: 'left' | 'right' | 'up' | 'down'
}

export const usePan = (opts: PanOptions = {}): CameraState => {
  const frame = useCurrentFrame()
  const from = opts.from ?? 0
  const duration = opts.duration ?? 30
  const distance = opts.distance ?? 200
  const direction = opts.direction ?? 'left'

  const progress = interpolate(
    frame,
    [from, from + duration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    }
  )

  const isHorizontal = direction === 'left' || direction === 'right'
  const sign = direction === 'left' || direction === 'up' ? -1 : 1

  return {
    zoom: 1,
    x: isHorizontal ? sign * distance * progress : 0,
    y: !isHorizontal ? sign * distance * progress : 0,
    rotation: 0,
  }
}

// -----------------------------------------------------------------
// Camera Shake
// Tremor de camera com decaimento. Ideal para impacto/alerta.
// -----------------------------------------------------------------
interface ShakeOptions {
  /** Frame de inicio do shake. Default: 0 */
  from?: number
  /** Duracao do shake em frames. Default: 15 */
  duration?: number
  /** Intensidade do tremor em px. Default: 10 */
  intensity?: number
}

export const useCameraShake = (opts: ShakeOptions = {}): CameraState => {
  const frame = useCurrentFrame()
  const from = opts.from ?? 0
  const duration = opts.duration ?? 15
  const intensity = opts.intensity ?? 10

  // Decai ao longo da duracao
  const decay = interpolate(
    frame,
    [from, from + duration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  )

  const x = Math.sin(frame * 1.5) * intensity * decay
  const y = Math.cos(frame * 1.3) * intensity * 0.6 * decay
  const rotation = Math.sin(frame * 1.1) * 0.8 * decay

  return { zoom: 1, x, y, rotation }
}

// -----------------------------------------------------------------
// Combine Camera Moves
// Compoe multiplos movimentos aditivamente.
// -----------------------------------------------------------------
export const combineCameraMoves = (...moves: CameraState[]): CameraState => ({
  x:        moves.reduce((acc, m) => acc + m.x, 0),
  y:        moves.reduce((acc, m) => acc + m.y, 0),
  zoom:     moves.reduce((acc, m) => acc * m.zoom, 1),
  rotation: moves.reduce((acc, m) => acc + m.rotation, 0),
})
