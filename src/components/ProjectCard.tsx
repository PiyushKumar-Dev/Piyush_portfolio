import { useRef, type MouseEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/profile'
import { GitHubIcon } from './BrandIcons'
import { ProjectPreview } from './previews/Previews'

function useSpotlight() {
  const ref = useRef<HTMLElement>(null)
  const onMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return { ref, onMove }
}

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.github ? (
        <a
          href={p.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.title} source code on GitHub`}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-[13px] text-paper transition-colors hover:border-white/25 hover:bg-white/[0.07]"
        >
          <GitHubIcon size={14} /> Code
        </a>
      ) : (
        <span className="inline-flex h-9 items-center gap-2 rounded-full border border-dashed border-white/10 px-3.5 text-[13px] text-faint">
          <GitHubIcon size={14} /> Source not public
        </span>
      )}
      {p.demo ? (
        <a
          href={p.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.title} live demo`}
          className="group/demo inline-flex h-9 items-center gap-1.5 rounded-full bg-lime px-3.5 text-[13px] font-medium text-ink-950 transition-colors hover:bg-[#e0fb86]"
        >
          Live demo
          <ArrowUpRight size={14} className="transition-transform group-hover/demo:-translate-y-px group-hover/demo:translate-x-px" />
        </a>
      ) : null}
    </div>
  )
}

function Visual({ p, className = '' }: { p: Project; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {p.image ? (
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-xl border border-white/[0.08] object-cover object-top"
        />
      ) : (
        <div role="img" aria-label={`Illustrated preview of ${p.title}`} className="h-full w-full">
          <ProjectPreview kind={p.preview} />
        </div>
      )}
    </div>
  )
}

const spotlight =
  'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(500px_circle_at_var(--mx)_var(--my),rgba(212,245,106,0.06),transparent_40%)]'

export function FeaturedProjectCard({ p, index, flip }: { p: Project; index: number; flip?: boolean }) {
  const { ref, onMove } = useSpotlight()
  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      className="surface group relative grid overflow-hidden rounded-3xl transition-[border-color] duration-500 hover:border-white/15 lg:grid-cols-2"
    >
      <span aria-hidden className={spotlight} />
      <div className={`relative flex flex-col justify-between gap-10 p-7 sm:p-10 ${flip ? 'lg:order-2' : ''}`}>
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-faint">{String(index).padStart(2, '0')}</span>
            <span className="h-px w-6 bg-white/10" aria-hidden />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">Featured</span>
            {p.label && <span className="tag">{p.label}</span>}
            {p.badge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/[0.07] px-2.5 py-1 font-mono text-[10.5px] leading-none text-lime">
                {p.badge === 'Live' && <span className="size-1.5 rounded-full bg-lime" />}
                {p.badge}
              </span>
            )}
          </div>
          <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em] text-paper sm:text-4xl">{p.title}</h3>
          <p className="mt-1.5 font-serif text-xl italic text-mute">{p.tagline}</p>
          <p className="mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-mute">{p.description}</p>
          {p.features && (
            <ul className="mt-6 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-[14px] leading-relaxed text-paper/75">
                  <span aria-hidden className="mt-[9px] size-1 shrink-0 rounded-full bg-lime/80" />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="space-y-6">
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {p.stack.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          <Links p={p} />
        </div>
      </div>
      <div className={`relative flex items-center border-white/[0.06] bg-[linear-gradient(135deg,rgba(255,255,255,0.025),transparent)] p-5 sm:p-8 lg:border-l ${flip ? 'lg:order-1 lg:border-l-0 lg:border-r' : ''} border-t lg:border-t-0`}>
        <Visual
          p={p}
          className="aspect-[16/10] w-full lg:aspect-[4/3.4] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.015]"
        />
      </div>
    </article>
  )
}

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  const { ref, onMove } = useSpotlight()
  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      className="surface group relative flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-white/15"
    >
      <span aria-hidden className={spotlight} />
      <div className="border-b border-white/[0.06] bg-[linear-gradient(135deg,rgba(255,255,255,0.025),transparent)] p-4 sm:p-5">
        <Visual p={p} className="aspect-[16/10] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-faint">{String(index).padStart(2, '0')}</span>
          {p.label && <span className="tag">{p.label}</span>}
        </div>
        <h3 className="mt-4 text-xl font-medium tracking-tight text-paper">{p.title}</h3>
        <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-mute">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {p.stack.map((t) => (
            <li key={t} className="tag !px-2 !text-[10.5px]">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Links p={p} />
        </div>
      </div>
    </article>
  )
}
