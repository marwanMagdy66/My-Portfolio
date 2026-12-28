import { useState, type FormEvent } from 'react'
import FitName from '@/components/ui/FitName'
import Topo from '@/components/ui/Topo'
import { profile } from '@/data/profile'
import { projectMailto, type ProjectRequest } from '@/lib/mail'
import styles from './Contact.module.css'

const links = [
  { label: 'LinkedIn', value: 'marwan-magdy', href: profile.linkedin },
  { label: 'GitHub', value: 'marwanMagdy66', href: profile.github },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { label: 'CV', value: 'Download PDF', href: profile.cv, download: true },
]

const fields: Record<keyof ProjectRequest, { label: string; placeholder: string }> = {
  name: { label: 'Your name', placeholder: 'your name' },
  need: { label: 'What you need', placeholder: 'a web app' },
  timeframe: { label: 'Timeframe', placeholder: 'a month' },
}

export default function Contact({ onReplayIntro }: { onReplayIntro: () => void }) {
  const [request, setRequest] = useState<ProjectRequest>({ name: '', need: '', timeframe: '' })

  const field = (key: keyof ProjectRequest) => (
    <input
      required
      aria-label={fields[key].label}
      placeholder={fields[key].placeholder}
      autoComplete={key === 'name' ? 'name' : 'off'}
      size={Math.max(fields[key].placeholder.length, request[key].length)}
      value={request[key]}
      onChange={(e) => setRequest({ ...request, [key]: e.target.value })}
    />
  )

  const submit = (event: FormEvent) => {
    event.preventDefault()
    window.location.href = projectMailto(request)
  }

  return (
    <footer id="contact" data-section="contact" data-tone="dark" className={styles.contact}>
      <Topo tone="violet" />
      <div className={styles.top}>
        <form onSubmit={submit}>
          <h2>Start a project</h2>
          <p className={styles.sentence}>
            Hi {profile.firstName}, I'm {field('name')}. I need {field('need')} within {field('timeframe')}.
          </p>
          <button className={styles.send}>Write the email</button>
        </form>
        <ul className={styles.links}>
          {links.map(({ label, value, href, download }) => (
            <li key={label}>
              <a href={href} download={download} {...(!download && !/^(mailto|tel):/.test(href) && { target: '_blank', rel: 'noreferrer' })}>
                <span>{label}</span>
                <span>{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button className={styles.name} onClick={onReplayIntro} title="Replay the intro">
        <FitName />
      </button>
    </footer>
  )
}
