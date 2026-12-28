import styles from './Mascot.module.css'

/** Small robot that perches on the active nav link. */
export default function Mascot() {
  return (
    <svg className={styles.mascot} width="24" height="20" viewBox="0 0 24 20">
      <rect className={styles.head} x="2" y="3" width="20" height="16" rx="6" />
      <rect className={styles.face} x="5" y="7" width="14" height="8" rx="4" />
      <g className={styles.eyes}>
        <circle cx="9.3" cy="11" r="1.6" />
        <circle cx="14.7" cy="11" r="1.6" />
      </g>
    </svg>
  )
}
