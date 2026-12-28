import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import { profile } from '@/data/profile'
import styles from './FitName.module.css'

/** The full name, sized so it always spans its container. Stacks on phones. */
export default function FitName({ className = '' }: { className?: string }) {
  const box = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = box.current!
    const inner = el.firstElementChild as HTMLElement
    const fit = () => {
      inner.style.fontSize = '100px'
      const size = (el.clientWidth / inner.offsetWidth) * 100
      inner.style.fontSize = `${size}px`
    }
    fit()
    document.fonts.ready.then(fit)
    let width = el.clientWidth
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return
      width = el.clientWidth
      fit()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  let index = 0
  return (
    <span ref={box} className={`${styles.box} ${className}`}>
      <span className={styles.inner} aria-hidden>
        {[profile.firstName, profile.lastName].map((word) => (
          <span key={word} className={styles.word}>
            {[...word].map((letter, i) => (
              <span key={i} className={styles.letter} style={{ '--i': index++ } as CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span className="sr-only">
        {profile.firstName} {profile.lastName}
      </span>
    </span>
  )
}
