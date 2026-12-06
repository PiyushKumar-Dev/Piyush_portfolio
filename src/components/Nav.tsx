import { useEffect, useState } from 'react'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export const SECTION_IDS = ['home', ...NAV.map((n) => n.id)]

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
        className={`border-b transition-[background-color,border-color] duration-300 ${
          scrolled || open ? 'border-white/[0.06] bg-ink-950/90 backdrop-blur-md' : 'border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between gap-4">
          <a href="#home" className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-lime transition-colors group-hover:border-lime/40">
              {profile.initials}
            </span>
            <span className="text-paper/80">Piyush Kumar</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`block rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors duration-200 ${
                      isActive ? 'bg-white/[0.08] text-paper' : 'text-mute hover:text-paper'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              download="Piyush-Kumar-Resume.pdf"
              className="hidden h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-[13px] font-medium text-paper transition-colors hover:border-lime/40 hover:text-lime sm:inline-flex"
            >
              <ArrowDownToLine size={14} aria-hidden />
              Résumé
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-paper md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 bg-ink-950 md:hidden">
          <ul className="container-x flex flex-col pt-4">
            {NAV.map((item) => (
              <li key={item.id} className="border-b border-white/[0.06]">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-4 text-2xl tracking-tight ${active === item.id ? 'text-paper' : 'text-mute'}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-8">
              <a
                href={profile.resumeUrl}
                download="Piyush-Kumar-Resume.pdf"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-sm font-medium text-ink-950"
              >
                <ArrowDownToLine size={15} aria-hidden /> Download Résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
