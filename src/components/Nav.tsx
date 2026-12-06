import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownToLine, Command, Menu, X } from 'lucide-react'
import { openPalette } from './CommandPalette'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const

export const SECTION_IDS = NAV.map((n) => n.id)

export function Nav() {
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight"
            aria-label={`${profile.name} — home`}
          >
            <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-lime transition-colors group-hover:border-lime/40">
              {profile.initials}
            </span>
            <span className="hidden text-paper/80 sm:inline">piyush.dev</span>
          </a>

          <ul className="relative hidden items-center gap-0.5 rounded-full border border-white/[0.07] bg-white/[0.02] p-1 lg:flex">
            {NAV.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative z-10 block rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${
                      isActive ? 'text-paper' : 'text-faint hover:text-mute'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 font-mono text-[11px] text-faint transition-colors hover:border-white/20 hover:text-paper md:inline-flex"
              aria-label="Open command palette"
            >
              <Command size={12} aria-hidden /> K
            </button>
            <a
              href={profile.resumeUrl}
              download="Piyush-Kumar-Resume.pdf"
              className="hidden h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-[13px] font-medium text-paper transition-colors hover:border-lime/40 hover:text-lime sm:inline-flex"
            >
              <ArrowDownToLine size={14} aria-hidden />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-paper lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-16 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col pt-6">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-white/[0.06]"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-4 text-2xl tracking-tight ${
                      active === item.id ? 'text-paper' : 'text-mute'
                    }`}
                  >
                    {item.label}
                    <span className="font-mono text-xs text-faint">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-8">
                <a
                  href={profile.resumeUrl}
                  download="Piyush-Kumar-Resume.pdf"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-lime text-sm font-medium text-ink-950"
                >
                  <ArrowDownToLine size={15} aria-hidden /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
