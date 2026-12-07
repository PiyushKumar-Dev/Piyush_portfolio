import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { cp, experience, profile, projects } from '../data/profile'

type Line = { kind: 'cmd' | 'out'; text: ReactNode }

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const open = (url: string) => window.open(url, '_blank', 'noopener')

const out = (s: ReactNode): Line => ({ kind: 'out', text: s })
const dim = (s: ReactNode) => <span className="text-faint">{s}</span>
const hi = (s: ReactNode) => <span className="text-lime">{s}</span>

function run(cmd: string): { lines: Line[]; clear?: boolean } {
  const c = cmd.trim().toLowerCase()
  switch (c) {
    case '':
      return { lines: [] }
    case 'help':
      return {
        lines: [
          out(
            <>
              {hi('whoami')} {hi('experience')} {hi('projects')} {hi('skills')} {hi('stats')}
            </>,
          ),
          out(
            <>
              {hi('contact')} {hi('resume')} {hi('github')} {hi('linkedin')} {hi('clear')}
            </>,
          ),
        ],
      }
    case 'whoami':
      return { lines: [out(`${profile.name.toLowerCase()} — software developer · ${profile.location}`)] }
    case 'experience':
    case 'ls experience':
      go('experience')
      return { lines: [out(<>isro/ursc  {dim(`${experience.role} · ${experience.period}`)}</>)] }
    case 'projects':
    case 'ls projects':
      go('projects')
      return { lines: [out(projects.map((p) => p.id).join('  '))] }
    case 'skills':
      go('skills')
      return { lines: [out('c++  javascript  python  node  express  react  mongodb  postgres  flask  docker')] }
    case 'stats':
      go('achievements')
      return { lines: [out(<>leetcode {hi(`${cp.solved}+`)} solved · max rating {hi(String(cp.maxRating))} · codechef {hi(`${cp.codechefStars}★`)}</>)] }
    case 'contact':
      go('contact')
      return { lines: [out(profile.email)] }
    case 'resume':
      window.location.hash = '#resume'
      return { lines: [out('opening résumé …')] }
    case 'github':
      open(profile.links.github)
      return { lines: [out('opening github …')] }
    case 'linkedin':
      open(profile.links.linkedin)
      return { lines: [out('opening linkedin …')] }
    case 'sudo hire-me':
    case 'sudo hire piyush':
      go('contact')
      return { lines: [out(<>{hi('permission granted.')} taking you to contact →</>)] }
    case 'clear':
      return { lines: [], clear: true }
    default:
      return { lines: [out(<>command not found: {cmd.trim()} {dim('— try `help`')}</>)] }
  }
}

const SCRIPT = ['whoami', 'experience --brief', 'stats']

function scripted(cmd: string): Line[] {
  if (cmd === 'experience --brief')
    return [out(<>isro/ursc  {dim('sole intern · real-time vehicle tracking · Jul–Aug 2026')}</>)]
  if (cmd === 'stats') return [out(<>leetcode {hi(`${cp.solved}+`)} solved · max rating {hi(String(cp.maxRating))} · codechef {hi(`${cp.codechefStars}★`)}</>)]
  return run(cmd).lines
}

export function Terminal() {
  const reduce = useReducedMotion()
  const [lines, setLines] = useState<Line[]>([])
  const [typing, setTyping] = useState('')
  const [ready, setReady] = useState(false)
  const [input, setInput] = useState('')
  const [hist, setHist] = useState<string[]>([])
  const [hIdx, setHIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  // intro script
  useEffect(() => {
    if (reduce) {
      setLines(SCRIPT.flatMap((c) => [{ kind: 'cmd', text: c } as Line, ...scripted(c)]))
      setReady(true)
      return
    }
    let cancelled = false
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
    ;(async () => {
      await sleep(900)
      for (const cmd of SCRIPT) {
        for (let i = 1; i <= cmd.length; i++) {
          if (cancelled) return
          setTyping(cmd.slice(0, i))
          await sleep(45 + Math.random() * 45)
        }
        await sleep(250)
        if (cancelled) return
        setTyping('')
        setLines((l) => [...l, { kind: 'cmd', text: cmd }, ...scripted(cmd)])
        await sleep(450)
      }
      if (!cancelled) setReady(true)
    })()
    return () => {
      cancelled = true
    }
  }, [reduce])

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, typing])

  const submit = () => {
    const cmd = input
    const r = run(cmd)
    setLines((l) => (r.clear ? [] : [...l, { kind: 'cmd', text: cmd }, ...r.lines]))
    if (cmd.trim()) setHist((h) => [cmd, ...h].slice(0, 30))
    setHIdx(-1)
    setInput('')
  }

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit()
    else if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault()
      const i = Math.min(hIdx + 1, hist.length - 1)
      setHIdx(i)
      setInput(hist[i])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIdx - 1
      setHIdx(Math.max(i, -1))
      setInput(i >= 0 ? hist[i] : '')
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    }
  }

  const prompt = (
    <span className="mr-2 select-none">
      <span className="text-emerald">piyush</span>
      <span className="text-faint">@</span>
      <span className="text-[#89ddff]">dev</span>
      <span className="text-faint"> ~ </span>
      <span className="text-lime">$</span>
    </span>
  )

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0a0c]/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur"
      onClick={() => ready && inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-[11px] text-faint">piyush@dev — zsh</span>
        <span className="ml-auto hidden font-mono text-[10.5px] text-faint sm:inline">interactive · try `help`</span>
      </div>
      <div
        ref={bodyRef}
        className="h-[300px] overflow-y-auto px-4 py-4 font-mono text-[12.5px] leading-[1.75] [scrollbar-width:thin] sm:h-[320px]"
        role="log"
        aria-label="Interactive terminal"
      >
        <p className="text-faint">Welcome. Type `help` to explore (Ctrl/⌘ K opens quick navigation).</p>
        {lines.map((l, i) =>
          l.kind === 'cmd' ? (
            <p key={i} className="mt-2 text-paper">
              {prompt}
              {l.text}
            </p>
          ) : (
            <p key={i} className="whitespace-pre-wrap break-words text-mute">
              {l.text}
            </p>
          ),
        )}
        <div className="mt-2 flex items-center text-paper">
          {prompt}
          {ready ? (
            <>
              <label htmlFor="term-input" className="sr-only">
                Terminal command
              </label>
              <input
                id="term-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="type help"
                className="min-w-0 flex-1 bg-transparent text-[16px] text-paper caret-lime outline-none placeholder:text-white/20 sm:text-[12.5px]"
              />
            </>
          ) : (
            <span>
              {typing}
              <span className="animate-blink ml-px inline-block h-[1.05em] w-[7px] translate-y-[3px] bg-lime/80" aria-hidden />
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
