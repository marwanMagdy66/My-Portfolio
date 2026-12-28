import { useEffect, useRef } from 'react'

/** Runs `callback` once per animation frame while the page scrolls or resizes. */
export function useScrollFrame(callback: () => void) {
  const latest = useRef(callback)
  useEffect(() => {
    latest.current = callback
  })
  useEffect(() => {
    let frame = 0
    const run = () => {
      frame = 0
      latest.current()
    }
    const request = () => {
      frame ||= requestAnimationFrame(run)
    }
    latest.current()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [])
}

/** 0 when a pinned section reaches the top of the screen, 1 when it lets go. */
export function pinnedProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const distance = rect.height - window.innerHeight
  return distance <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / distance))
}
