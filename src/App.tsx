import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Achievements } from './sections/Achievements'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { PaletteLoader } from './components/PaletteLoader'
import { ResumeLoader } from './components/ResumeLoader'

export default function App() {
  // The page renders client-side, so the browser's own jump to a #section link on first load
  // happens before the section exists. Re-apply it once React has rendered.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id && id !== 'resume') requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <PaletteLoader />
      <ResumeLoader />
    </>
  )
}
