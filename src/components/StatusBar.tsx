import { useEffect, useState } from 'react'
import { Command, GitBranch } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'
import { openPalette } from './CommandPalette'
import { SECTION_IDS } from './Nav'

function useIST() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const iv = window.setInterval(() => setT(fmt()), 20_000)
    return () => window.clearInterval(iv)
  }, [])
  return t
}

/** Editor-style status bar pinned to the bottom on large screens. */
export function StatusBar() {
  const active = useActiveSection(SECTION_IDS)
  const time = useIST()
  return (
    <div
      aria-hidden="false"
      className="fixed inset-x-0 bottom-0 z-40 hidden h-7 items-center justify-between border-t border-white/[0.06] bg-ink-950/85 px-4 font-mono text-[10.5px] text-faint backdrop-blur-xl lg:flex"
    >
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5 text-mute">
          <GitBranch size={11} aria-hidden /> main
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-lime" aria-hidden /> open to work
        </span>
        <span>~/{active === 'home' ? '' : active}</span>
      </div>
      <div className="flex items-center gap-4">
        <span>Bengaluru · {time} IST</span>
        <button type="button" onClick={openPalette} className="flex items-center gap-1 text-mute transition-colors hover:text-lime">
          <Command size={11} aria-hidden /> K command palette
        </button>
        <span>UTF-8</span>
        <span>TypeScript</span>
      </div>
    </div>
  )
}
