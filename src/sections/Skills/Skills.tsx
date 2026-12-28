import { useRef, useState } from 'react'
import Topo from '@/components/ui/Topo'
import { skillGroups } from '@/data/skills'
import { pinnedProgress, useScrollFrame } from '@/hooks/useScrollFrame'
import SkillVisual from './visuals/SkillVisual'
import styles from './Skills.module.css'

const last = skillGroups.length - 1

export default function Skills() {
  const section = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useScrollFrame(() => {
    const progress = pinnedProgress(section.current!)
    setActive(Math.min(last, Math.floor(progress * skillGroups.length)))
  })

  const goTo = (index: number) => {
    const el = section.current!
    const distance = el.offsetHeight - window.innerHeight
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (distance * (index + 0.5)) / skillGroups.length })
  }

  return (
    <section
      ref={section}
      id="skills"
      data-section="skills"
      data-tone="dark"
      className={styles.skills}
      style={{ height: `${100 + skillGroups.length * 62}vh` }}
    >
      <div className={styles.pin}>
        <Topo tone="violet" />
        <div className={styles.copy}>
          <h2>What I work with</h2>
          <div className={styles.groups}>
            {skillGroups.map((group, i) => (
              <article key={group.title} className={styles.group} data-active={i === active}>
                <h3>{group.title}</h3>
                <p>{group.summary}</p>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className={styles.steps}>
            {skillGroups.map((group, i) => (
              <button key={group.title} aria-label={`Show ${group.title}`} aria-pressed={i === active} onClick={() => goTo(i)} />
            ))}
          </div>
        </div>
        <div className={styles.stage} aria-hidden>
          <div className={styles.shadow} />
          {skillGroups.map((group, i) => {
            const place = i < active ? 'gone' : i === active ? 'top' : i === active + 1 ? 'next' : 'waiting'
            return (
              <div key={group.title} className={styles.sheet} data-place={place}>
                <SkillVisual name={group.visual} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
