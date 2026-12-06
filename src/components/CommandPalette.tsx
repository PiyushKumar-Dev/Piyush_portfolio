import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownToLine, AtSign, Briefcase, CornerDownLeft, FolderGit2, Globe, Hash, Search } from 'lucide-react'
import { profile, projects } from '../data/profile'

type Item = { id: string; label: string; hint: string; group: string; Icon: typeof Search; run: () => void }

export const openPalette = () => window.dispatchEvent(new CustomEvent('open-palette'))

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const ext = (url: string) => window.open(url, '_blank', 'noopener')

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [toast, setToast] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo<Item[]>(
    () => [
      ...['home', 'experience', 'projects', 'about', 'skills', 'achievements', 'contact'].map((id) => ({
        id: `go-${id}`,
        label: id[0].toUpperCase() + id.slice(1),
        hint: `#${id}`,
        group: 'Navigate',
        Icon: Hash,
        run: () => go(id),
      })),
      ...projects
        .filter((p) => p.demo || p.github)
        .map((p) => ({
          id: `p-${p.id}`,
          label: p.demo ? `${p.title} — live demo` : `${p.title} — source`,
          hint: p.demo ? 'onrender.com' : 'github',
          group: 'Projects',
          Icon: p.demo ? Globe : FolderGit2,
          run: () => ext((p.demo ?? p.github)!),
        })),
      { id: 'resume', label: 'Download resume', hint: 'PDF', group: 'Actions', Icon: ArrowDownToLine, run: () => ext(profile.resumeUrl) },
      {
        id: 'email',
        label: 'Copy email address',
        hint: profile.email,
        group: 'Actions',
        Icon: AtSign,
        run: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {})
          setToast('Email copied')
          window.setTimeout(() => setToast(''), 1600)
        },
      },
      { id: 'gh', label: 'GitHub', hint: 'PiyushKumar-Dev', group: 'Profiles', Icon: FolderGit2, run: () => ext(profile.links.github) },
      { id: 'li', label: 'LinkedIn', hint: 'piyush-kumar', group: 'Profiles', Icon: Briefcase, run: () => ext(profile.links.linkedin) },
      { id: 'lc', label: 'LeetCode', hint: 'piyushdeshi01', group: 'Profiles', Icon: Hash, run: () => ext(profile.links.leetcode) },
      { id: 'cc', label: 'CodeChef', hint: 'charm_sail_01', group: 'Profiles', Icon: Hash, run: () => ext(profile.links.codechef) },
    ],
    [],
  )

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? items.filter((i) => `${i.label} ${i.hint} ${i.group}`.toLowerCase().includes(s)) : items
  }, [q, items])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-palette', onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQ('')
      setSel(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => setSel(0), [q])

  const choose = (i: Item | undefined) => {
    if (!i) return
    setOpen(false)
    i.run()
  }

  let lastGroup = ''

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
              onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false)
                else if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setSel((s) => Math.min(s + 1, filtered.length - 1))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setSel((s) => Math.max(s - 1, 0))
                } else if (e.key === 'Enter') {
                  e.preventDefault()
                  choose(filtered[sel])
                }
              }}
            >
              <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
                <Search size={16} className="text-faint" aria-hidden />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Jump to a section, project or profile…"
                  aria-label="Search commands"
                  className="h-14 flex-1 bg-transparent text-[16px] text-paper outline-none placeholder:text-faint sm:text-[15px]"
                />
                <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-faint">esc</kbd>
              </div>
              <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-faint">No results for “{q}”</li>}
                {filtered.map((it, idx) => {
                  const header = it.group !== lastGroup
                  lastGroup = it.group
                  return (
                    <li key={it.id} role="option" aria-selected={idx === sel}>
                      {header && <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{it.group}</p>}
                      <button
                        type="button"
                        onMouseEnter={() => setSel(idx)}
                        onClick={() => choose(it)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                          idx === sel ? 'bg-white/[0.07] text-paper' : 'text-mute'
                        }`}
                      >
                        <it.Icon size={15} className={idx === sel ? 'text-lime' : 'text-faint'} aria-hidden />
                        <span className="flex-1 truncate">{it.label}</span>
                        <span className="hidden truncate font-mono text-[11px] text-faint sm:inline">{it.hint}</span>
                        {idx === sel && <CornerDownLeft size={13} className="text-faint" aria-hidden />}
                      </button>
                    </li>
                  )
                })}
              </ul>
              <div className="flex items-center gap-4 border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10.5px] text-faint">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span className="ml-auto">⌘K / Ctrl K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-12 left-1/2 z-[95] -translate-x-1/2 rounded-full bg-lime px-4 py-2 text-sm font-medium text-ink-950"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
