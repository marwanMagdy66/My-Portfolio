import { useCallback, useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import { ThemeProvider } from '@/hooks/useTheme'
import About from '@/sections/About/About'
import Contact from '@/sections/Contact/Contact'
import Experience from '@/sections/Experience/Experience'
import Hero from '@/sections/Hero/Hero'
import Intro from '@/sections/Intro/Intro'
import Skills from '@/sections/Skills/Skills'
import Work from '@/sections/Work/Work'

export default function App() {
  const [introPlaying, setIntroPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const finishIntro = useCallback(() => setIntroPlaying(false), [])
  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setIntroPlaying(true)
  }, [])

  return (
    <ThemeProvider>
      {introPlaying && <Intro onDone={finishIntro} />}
      <div inert={introPlaying}>
        <Navbar />
        <main>
          <Hero ready={!introPlaying} />
          <About />
          <Skills />
          <Work />
          <Experience />
        </main>
        <Contact onReplayIntro={replayIntro} />
      </div>
    </ThemeProvider>
  )
}
