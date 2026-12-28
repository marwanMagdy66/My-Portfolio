import styles from './Topo.module.css'

/** Contour-map backdrop. `ink` for light surfaces, `violet` for dark ones. */
export default function Topo({ tone }: { tone: 'ink' | 'violet' | 'theme' }) {
  return <div aria-hidden className={`${styles.topo} ${styles[tone]}`} />
}
