import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Button from '@/components/ui/Button'
import { navLinks, profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useTheme } from '@/hooks/useTheme'
import Logo from './Logo'
import Mascot from './Mascot'
import styles from './Navbar.module.css'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { theme } = useTheme()
  const { section, tone, scrolled } = useActiveSection()
  const [open, setOpen] = useState(false)
  const list = useRef<HTMLUListElement>(null)
  const pill = useRef<HTMLSpanElement>(null)
  const resolvedTone = tone === 'theme' ? theme : tone

  // Slide the highlight, with the mascot sitting on it, to the active link.
  useLayoutEffect(() => {
    const place = () => {
      const link = list.current?.querySelector<HTMLElement>('[aria-current]')
      if (!pill.current) return
      pill.current.dataset.visible = String(Boolean(link))
      if (!link) return
      pill.current.style.width = `${link.offsetWidth}px`
      pill.current.style.transform = `translateX(${link.offsetLeft}px)`
    }
    place()
    document.fonts.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [section])

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.nav} data-tone-now={resolvedTone} data-scrolled={scrolled || open}>
        <a href="#home" className={styles.brand}>
          <Logo />
          <span>{profile.firstName} {profile.lastName}</span>
        </a>

        <div id="nav-links" className={styles.links} data-open={open}>
          <span ref={pill} aria-hidden className={styles.pill}>
            <Mascot />
          </span>
          <ul ref={list}>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={section === id ? 'true' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.actions}>
          <ThemeToggle />
          <Button href="#contact" className={styles.cta}>Start a project</Button>
          <button
            className={styles.menu}
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d={open ? 'M4 4l12 12M16 4L4 16' : 'M2 6h16M2 14h16'} />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}
