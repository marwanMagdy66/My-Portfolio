import { useEffect, useRef } from 'react'
import portrait from '@/assets/images/portrait.webp'
import robotLines from '@/assets/images/robot-lines.svg'
import { profile } from '@/data/profile'
import styles from './Portrait.module.css'
import { createRobotEffect, type RobotEffect } from './robotEffect'

/** Portrait cutout. Hovering or tapping the face turns it into a robot. */
export default function Portrait() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const effect = useRef<RobotEffect | null>(null)

  useEffect(() => {
    let cancelled = false
    const lines = new Image()
    lines.src = robotLines
    Promise.all([img.current!.decode(), lines.decode()])
      .then(() => {
        if (!cancelled) effect.current = createRobotEffect(canvas.current!, img.current!, lines)
      })
      .catch((error) => console.warn('Robot effect is off, showing the plain photo.', error))
    return () => {
      cancelled = true
      effect.current?.dispose()
      effect.current = null
    }
  }, [])

  return (
    <div className={styles.portrait}>
      <img ref={img} src={portrait} width={1800} height={1425} alt={`Portrait of ${profile.firstName} ${profile.lastName}`} />
      <canvas ref={canvas} aria-hidden />
      <div
        className={styles.face}
        onPointerEnter={() => effect.current?.setActive(true)}
        onPointerLeave={() => effect.current?.setActive(false)}
      />
    </div>
  )
}
