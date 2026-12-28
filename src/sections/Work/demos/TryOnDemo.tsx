import { useState } from 'react'
import styles from './demos.module.css'

const garments = [
  { name: 'Sand shirt', color: '#f0c987' },
  { name: 'Sky hoodie', color: '#7cc7ee' },
  { name: 'Coral tee', color: '#f0705c' },
  { name: 'Forest polo', color: '#3f9b72' },
]

export default function TryOnDemo() {
  const [picked, setPicked] = useState(0)
  return (
    <div className={`${styles.panel} ${styles.tryon}`}>
      <strong>Virtual try-on</strong>
      <div className={`${styles.fitting} ${styles.grow}`}>
        <div className={styles.mirror}>
          <svg viewBox="0 0 200 230" role="img" aria-label={`Mannequin wearing the ${garments[picked].name.toLowerCase()}`}>
            <g fill="#cfc6f5">
              <ellipse cx="100" cy="38" rx="23" ry="28" />
              <rect x="89" y="58" width="22" height="26" rx="8" />
              <path d="M30 150l-8 70h24l12-66zM170 150l8 70h-24l-12-66z" />
            </g>
            <path className={styles.garment} fill={garments[picked].color} d="M80 74Q100 90 120 74L158 88Q172 96 176 156L146 162L142 130V230H58V130L54 162L24 156Q28 96 42 88Z" />
          </svg>
          <span key={picked} className={styles.beam} aria-hidden />
        </div>
        <div className={styles.options}>
          {garments.map((garment, i) => (
            <button key={garment.name} aria-pressed={i === picked} onClick={() => setPicked(i)}>
              <span className={styles.swatch} style={{ background: garment.color }} />
              {garment.name}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.note}>
        The store sends the photo to the Node.js API, which passes it to the Flask model and returns the result.
      </p>
    </div>
  )
}
