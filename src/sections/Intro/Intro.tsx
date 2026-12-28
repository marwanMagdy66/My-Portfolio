import { useEffect, useRef, useState } from 'react'
import styles from './Intro.module.css'

const FADE_MS = 650

/** Full-screen opening: white cubes fly in and lock into the initials. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    let dispose: (() => void) | undefined
    import('./introScene')
      .then(({ playIntro }) => {
        if (!cancelled) dispose = playIntro(canvas.current!, () => setLeaving(true))
      })
      .catch(() => setLeaving(true)) // No WebGL: go straight to the page.
    document.documentElement.style.overflow = 'hidden'
    return () => {
      cancelled = true
      dispose?.()
      document.documentElement.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(onDone, FADE_MS)
    return () => clearTimeout(timer)
  }, [leaving, onDone])

  return (
    <div className={styles.intro} data-leaving={leaving} style={{ transitionDuration: `${FADE_MS}ms` }}>
      <canvas ref={canvas} aria-hidden />
      <button className={styles.skip} onClick={() => setLeaving(true)}>Skip intro</button>
    </div>
  )
}
