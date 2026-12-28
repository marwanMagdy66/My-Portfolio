import { useRef, useState } from 'react'
import Topo from '@/components/ui/Topo'
import { projects } from '@/data/projects'
import { pinnedProgress, useScrollFrame } from '@/hooks/useScrollFrame'
import ProjectCard from './ProjectCard'
import styles from './Work.module.css'

export default function Work() {
  const banner = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLSpanElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useScrollFrame(() => {
    // WORK crosses the screen from right to left.
    const progress = pinnedProgress(banner.current!)
    const travel = window.innerWidth + word.current!.offsetWidth
    word.current!.style.transform = `translateX(${window.innerWidth - progress * travel}px)`

    const cards = [...deck.current!.querySelectorAll<HTMLElement>('[data-card]')]
    const current = cards.findLastIndex((card) => card.getBoundingClientRect().top < window.innerHeight * 0.55)
    setActive(Math.max(0, current))
  })

  return (
    <section id="work" data-section="work" className={styles.work}>
      <div ref={banner} data-section="work" data-tone="dark" className={styles.banner}>
        <div className={styles.bannerPin}>
          <Topo tone="violet" />
          <h2>
            <span className="sr-only">Work</span>
            <span ref={word} aria-hidden className={styles.word}>WORK</span>
          </h2>
        </div>
      </div>
      <div
        ref={deck}
        data-section="work"
        data-tone="light"
        className={styles.deck}
        style={{ backgroundColor: projects[active].colors.page }}
      >
        <Topo tone="ink" />
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} depth={Math.max(0, active - i)} />
        ))}
      </div>
    </section>
  )
}
