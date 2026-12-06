import { ArrowUpRight, Award, Wrench } from 'lucide-react'
import type { Project } from '../data/profile'
import { GitHubIcon } from './BrandIcons'

export function ProjectCard({ p, flip }: { p: Project; flip?: boolean }) {
  return (
    <article
      className={`surface group grid overflow-hidden rounded-3xl transition-colors duration-300 hover:border-white/15 ${p.image ? 'lg:grid-cols-2' : ''}`}
    >
      <div className={`flex flex-col gap-6 p-6 sm:p-9 ${flip && p.image ? 'lg:order-2' : ''} ${p.image ? '' : 'max-w-3xl'}`}>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs text-lime">{p.label}</p>
            {p.award && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/[0.07] px-2.5 py-1 text-[11px] text-lime">
                <Award size={12} aria-hidden /> {p.award}
              </span>
            )}
          </div>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-paper sm:text-3xl">{p.title}</h3>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-mute">{p.problem}</p>
        </div>

        <div>
          <h4 className="text-[13px] font-medium text-paper">What I built</h4>
          <ul className="mt-2.5 space-y-2">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3 text-[14px] leading-relaxed text-mute">
                <span aria-hidden className="mt-[9px] size-1 shrink-0 rounded-full bg-lime/80" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {p.hardPart && (
          <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4">
            <h4 className="flex items-center gap-2 text-[13px] font-medium text-paper">
              <Wrench size={13} className="text-lime" aria-hidden /> The hard part
            </h4>
            <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{p.hardPart}</p>
          </div>
        )}

        <div className="mt-auto space-y-5">
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {p.stack.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-2">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 text-[13px] text-paper transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <GitHubIcon size={14} /> Source code
                <span className="sr-only"> for {p.title}</span>
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="group/demo inline-flex h-10 items-center gap-1.5 rounded-full bg-lime px-4 text-[13px] font-medium text-ink-950 transition-colors hover:bg-[#e0fb86]"
              >
                Live demo
                <span className="sr-only"> of {p.title}</span>
                <ArrowUpRight size={14} className="transition-transform group-hover/demo:-translate-y-px group-hover/demo:translate-x-px" aria-hidden />
              </a>
            )}
            {p.demoNote && <span className="text-xs text-faint">{p.demoNote}</span>}
          </div>
        </div>
      </div>

      {p.image && p.imageSize && (
      <figure
        className={`relative flex flex-col justify-center border-t border-white/[0.06] bg-white/[0.015] p-4 sm:p-6 lg:border-l lg:border-t-0 ${flip ? 'lg:order-1 lg:border-l-0 lg:border-r' : ''}`}
      >
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900">
          <img
            src={p.image}
            alt={p.imageAlt ?? ''}
            width={p.imageSize[0]}
            height={p.imageSize[1]}
            loading="lazy"
            decoding="async"
            className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        </div>
        <figcaption className="mt-2.5 text-xs text-faint">{p.imageNote}</figcaption>
      </figure>
      )}
    </article>
  )
}
