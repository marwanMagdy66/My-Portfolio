import Button, { ExternalIcon } from '@/components/ui/Button'
import FitName from '@/components/ui/FitName'
import Topo from '@/components/ui/Topo'
import { profile } from '@/data/profile'
import styles from './Hero.module.css'
import Portrait from './Portrait'

export default function Hero({ ready }: { ready: boolean }) {
  return (
    <section id="home" data-section="home" data-tone="theme" data-ready={ready} className={styles.hero}>
      <Topo tone="theme" />
      <h1 className={styles.name}>
        <FitName />
      </h1>
      <p className={styles.role}>{profile.role}</p>
      <Portrait />
      <p className={styles.intro}>{profile.intro}</p>
      <div className={styles.actions}>
        <Button href="#work">See my work</Button>
        <a className={styles.link} href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ExternalIcon />
        </a>
      </div>
    </section>
  )
}
