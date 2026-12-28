import { useState } from 'react'
import { useScrollFrame } from './useScrollFrame'

export type Tone = 'light' | 'dark' | 'theme'

/**
 * Watches elements marked with `data-section` / `data-tone` and reports the one
 * currently sitting behind the navbar.
 */
export function useActiveSection() {
  const [state, setState] = useState({ section: 'home', tone: 'theme' as Tone, scrolled: false })

  useScrollFrame(() => {
    const line = 44
    let section = 'home'
    let tone: Tone = 'theme'
    document.querySelectorAll<HTMLElement>('[data-tone]').forEach((el) => {
      const box = el.getBoundingClientRect()
      if (box.top <= line && box.bottom > line) {
        section = el.dataset.section ?? section
        tone = el.dataset.tone as Tone
      }
    })
    const scrolled = window.scrollY > 40
    setState((old) =>
      old.section === section && old.tone === tone && old.scrolled === scrolled ? old : { section, tone, scrolled },
    )
  })

  return state
}
