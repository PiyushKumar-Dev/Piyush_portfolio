import { MotionConfig } from 'motion/react'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Achievements } from './sections/Achievements'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { CommandPalette } from './components/CommandPalette'
import { StatusBar } from './components/StatusBar'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Divider />
        <Experience />
        <Divider />
        <Projects />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Achievements />
        <Divider />
        <Contact />
      </main>
      <Footer />
      <StatusBar />
      <CommandPalette />
    </MotionConfig>
  )
}

const Divider = () => (
  <div aria-hidden className="container-x">
    <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
  </div>
)
