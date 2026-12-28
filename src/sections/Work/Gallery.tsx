import { useRef, useState, type KeyboardEvent } from 'react'
import type { Shot } from '@/data/projects'
import styles from './Gallery.module.css'

interface Props {
  shots: Shot[]
  /** Shown in the little browser bar. */
  address: string
}

/** Screenshots of a live project: pick one below, or open it full size. */
export default function Gallery({ shots, address }: Props) {
  const [current, setCurrent] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const move = (by: number) => setCurrent((i) => (i + by + shots.length) % shots.length)

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  return (
    <div data-gallery className={styles.gallery}>
      <button className={styles.frame} aria-label={`Enlarge: ${shots[current].label}`} onClick={() => viewer.current?.showModal()}>
        <span className={styles.bar} aria-hidden>
          <i /><i /><i />
          <span>{address}</span>
        </span>
        <span className={styles.screen}>
          {shots.map((shot, i) => (
            <img key={shot.label} src={shot.src} alt={i === current ? shot.label : ''} width={1440} height={900} loading="lazy" data-on={i === current} />
          ))}
        </span>
      </button>

      <ul className={styles.thumbs}>
        {shots.map((shot, i) => (
          <li key={shot.label}>
            <button aria-pressed={i === current} onClick={() => setCurrent(i)}>
              <img src={shot.src} alt="" width={1440} height={900} loading="lazy" />
              <span>{shot.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={viewer}
        className={styles.viewer}
        aria-label="Screenshot viewer"
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === event.currentTarget && viewer.current?.close()}
      >
        <figure>
          <img src={shots[current].src} alt={shots[current].label} width={1440} height={900} />
          <figcaption>
            <button onClick={() => move(-1)}>Previous</button>
            <span aria-live="polite">{shots[current].label}, {current + 1} of {shots.length}</span>
            <button onClick={() => move(1)}>Next</button>
            <button onClick={() => viewer.current?.close()}>Close</button>
          </figcaption>
        </figure>
      </dialog>
    </div>
  )
}
