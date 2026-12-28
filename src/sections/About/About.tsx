import { useRef, useState } from 'react'
import Topo from '@/components/ui/Topo'
import { profile, stats } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { pinnedProgress, useScrollFrame } from '@/hooks/useScrollFrame'
import styles from './About.module.css'

const words = profile.statement.split(' ')

export default function About() {
  const section = useRef<HTMLElement>(null)
  const [lit, setLit] = useState(0)
  const reducedMotion = useReducedMotion()
  const litWords = reducedMotion ? words.length : lit

  useScrollFrame(() => {
    const progress = pinnedProgress(section.current!)
    setLit(Math.round(Math.min(1, progress / 0.72) * words.length))
  })

  return (
    <section ref={section} id="about" data-section="about" data-tone="dark" className={styles.about}>
      <svg className={styles.wave} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden>
        <path d="M0 62C240 88 420 60 680 28S1180 20 1440 52V91H0z" />
      </svg>
      <div className={styles.pin}>
        <Topo tone="violet" />
        <h2 className="sr-only">About me</h2>
        <p className={styles.statement}>
          {words.map((word, i) => (
            <span key={i} data-lit={i < litWords}>{word} </span>
          ))}
        </p>
        <dl className={styles.stats} data-visible={litWords > words.length * 0.8}>
          {stats.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
