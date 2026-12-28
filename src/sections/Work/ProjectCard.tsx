import type { ComponentType, CSSProperties } from 'react'
import Button from '@/components/ui/Button'
import type { Project, ProjectId } from '@/data/projects'
import ApiDemo from './demos/ApiDemo'
import ChatDemo from './demos/ChatDemo'
import Gallery from './Gallery'
import styles from './ProjectCard.module.css'

const demos: Partial<Record<ProjectId, ComponentType>> = {
  ecommerce: ApiDemo,
  chat: ChatDemo,
}

interface Props {
  project: Project
  index: number
  /** How many cards are stacked on top of this one. */
  depth: number
}

export default function ProjectCard({ project, index, depth }: Props) {
  const Demo = demos[project.id]
  const { card, text, muted } = project.colors
  const style = {
    '--card-bg': card, '--card-fg': text, '--card-muted': muted, '--index': index, '--depth': depth,
    '--btn-bg': text, '--btn-fg': card,
  } as CSSProperties

  return (
    <article data-card className={styles.card} style={style}>
      <div className={styles.surface}>
        <header>
          <h3>{project.name}</h3>
          <p>{project.kind}</p>
        </header>
        <div className={styles.copy}>
          <p>{project.summary}</p>
          <p className={styles.stack}>{project.stack.join(', ')}</p>
          <div className={styles.links}>
            {project.live && <Button href={project.live}>Open the site</Button>}
            <Button href={project.code} variant={project.live ? 'ghost' : 'solid'}>View the code</Button>
          </div>
        </div>
        <div className={styles.demo}>
          {project.shots ? (
            <Gallery shots={project.shots} address={new URL(project.live ?? project.code).host} />
          ) : (
            Demo && <Demo />
          )}
        </div>
      </div>
    </article>
  )
}
