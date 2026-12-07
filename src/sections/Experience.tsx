import { lazy, Suspense } from 'react'
import { ArrowUpRight, Calendar, Check, MapPin, Satellite } from 'lucide-react'
import { experience as e } from '../data/profile'
import { GitHubIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { useNearViewport } from '../hooks/useNearViewport'

// The live pipeline demo is the heaviest component: load it only when the reader gets close.
const TelemetryDemo = lazy(() => import('../components/TelemetryDemo').then((m) => ({ default: m.TelemetryDemo })))

export function Experience() {
  const [demoRef, near] = useNearViewport<HTMLDivElement>('600px')
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-20 sm:py-24">
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          title="Experience"
          intro="An end-to-end vehicle tracking pipeline that runs with no internet and no third-party map APIs."
        />

        <Reveal>
          <article className="surface relative overflow-hidden rounded-3xl">
            {/* Header */}
            <div className="grid gap-6 border-b border-white/[0.06] p-6 sm:p-10 lg:grid-cols-[1fr_auto]">
              <div className="flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-lime/30 bg-lime/[0.06] text-lime sm:size-14">
                  <Satellite size={22} strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.02em] text-paper sm:text-3xl">{e.role}</h3>
                  <p className="mt-1.5 text-[15px] text-mute">
                    {e.org} · {e.unit} · {e.group}
                  </p>
                  <p className="mt-1 text-[14px] text-faint">Project: {e.team}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-start gap-2 lg:flex-col lg:items-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.05] px-3 py-1.5 font-mono text-xs text-lime">
                  <Calendar size={12} aria-hidden /> {e.period}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-mute">
                  <MapPin size={12} aria-hidden /> {e.location}
                </span>
                <a
                  href={e.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-paper transition-colors hover:border-white/25"
                >
                  <GitHubIcon size={12} /> Source
                  <ArrowUpRight size={12} className="text-faint transition-transform group-hover:-translate-y-px group-hover:translate-x-px" aria-hidden />
                </a>
              </div>
            </div>

            {/* Facts */}
            <dl className="grid grid-cols-3 border-b border-white/[0.06]">
              {e.facts.map((f, i) => (
                <div key={f.k} className={`px-4 py-5 sm:px-10 ${i ? 'border-l border-white/[0.06]' : ''}`}>
                  <dt className="text-[11px] text-faint sm:text-xs">{f.k}</dt>
                  <dd className="mt-1 text-[15px] font-medium tracking-tight text-paper sm:text-lg">{f.v}</dd>
                </div>
              ))}
            </dl>

            <div className="p-6 sm:p-10">
              <ul className="max-w-3xl space-y-3.5">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[15.5px] leading-relaxed text-mute">
                    <Check size={16} className="mt-1 shrink-0 text-lime/80" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Reserve the demo's real height (measured at 375–1440 px) so lazy-loading it never shifts the page */}
              <div ref={demoRef} className="mt-10 min-h-[1130px] sm:min-h-[990px] lg:min-h-[540px]">
                <p className="mb-3 text-sm text-faint">How the pipeline works — a live re-enactment:</p>
                {near && (
                  <Suspense fallback={null}>
                    <TelemetryDemo />
                  </Suspense>
                )}
              </div>

              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies used">
                {e.stack.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
