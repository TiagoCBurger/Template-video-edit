import { useEffect, useCallback } from 'react'
import type { PlayerRef, CallbackListener } from '@remotion/player'
import { useTimelineStore } from '../store'

export function usePlayerSync(
  playerRef: React.RefObject<PlayerRef | null>,
) {
  const setCurrentFrame = useTimelineStore((s) => s.setCurrentFrame)
  const setIsPlaying = useTimelineStore((s) => s.setIsPlaying)

  useEffect(() => {
    const player = playerRef.current
    if (!player) return

    const onFrameUpdate: CallbackListener<'frameupdate'> = ({ detail }) => {
      setCurrentFrame(detail.frame)
    }

    const onPlay: CallbackListener<'play'> = () => setIsPlaying(true)
    const onPause: CallbackListener<'pause'> = () => setIsPlaying(false)
    const onEnded: CallbackListener<'ended'> = () => setIsPlaying(false)

    player.addEventListener('frameupdate', onFrameUpdate)
    player.addEventListener('play', onPlay)
    player.addEventListener('pause', onPause)
    player.addEventListener('ended', onEnded)

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate)
      player.removeEventListener('play', onPlay)
      player.removeEventListener('pause', onPause)
      player.removeEventListener('ended', onEnded)
    }
  }, [playerRef, setCurrentFrame, setIsPlaying])

  const seekTo = useCallback(
    (frame: number) => {
      const player = playerRef.current
      if (!player) return
      player.seekTo(frame)
      setCurrentFrame(frame)
    },
    [playerRef, setCurrentFrame],
  )

  const togglePlayback = useCallback(() => {
    const player = playerRef.current
    if (!player) return
    player.toggle()
  }, [playerRef])

  return { seekTo, togglePlayback }
}
