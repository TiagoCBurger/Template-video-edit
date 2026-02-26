import { useEffect, useState } from 'react'
import { delayRender, continueRender } from 'remotion'

const FONT_URLS = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap',
  'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap',
  'https://fonts.googleapis.com/icon?family=Material+Icons+Round',
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap',
]

export const useFonts = () => {
  const [handle] = useState(() => delayRender('Loading fonts'))
  useEffect(() => {
    let loaded = 0
    const done = () => {
      loaded++
      if (loaded >= FONT_URLS.length) {
        document.fonts.ready.then(() => continueRender(handle))
      }
    }
    FONT_URLS.forEach((href) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      link.onload = done
      link.onerror = done
      document.head.appendChild(link)
    })
  }, [handle])
}
