import { ArrowUpRight, Calendar, MapPin, Satellite } from 'lucide-react'
import { experience as e } from '../data/profile'
import { GitHubIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { Accent, SectionHeader } from '../components/SectionHeader'
import { TelemetryDemo } from '../components/TelemetryDemo'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,245,106,0.05),transparent)]" />
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          index="01"
          eyebrow="Experience"
          title={
            <>
              Real-time systems, <Accent>built at ISRO.</Accent>
            </>
          }
          intro="An end-to-end vehicle tracking pipeline that runs with no internet and no third-party map APIs — designed and built by me as the sole intern."
        />

        <Reveal>
          <article className="surface relative overflow-hidden rounded-3xl">
            {/* Header */}
            <div className="grid gap-8 border-b border-white/[0.06] p-6 sm:p-10 lg:grid-cols-[1fr_auto]">
              <div className="flex gap-5">
                <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl border border-lime/30 bg-lime/[0.06] text-lime">
                  <Satellite size={24} strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">{e.org}</p>
                  <h3 className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-paper sm:text-3xl">{e.role}</h3>
                  <p className="mt-1.5 text-[15px] text-mute">
                    {e.unit} · {e.group}
                  </p>
                  <p className="mt-1 font-serif text-lg italic text-paper/70">{e.team}</p>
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
            <dl className="grid grid-cols-2 border-b border-white/[0.06] md:grid-cols-4">
              {e.facts.map((f, i) => (
                <div
                  key={f.k}
                  className={`px-6 py-5 sm:px-10 ${i % 2 ? 'border-l border-white/[0.06]' : ''} ${i >= 2 ? 'border-t border-white/[0.06] md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}
                >
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">{f.k}</dt>
                  <dd className="mt-1.5 text-lg font-medium tracking-tight text-paper">{f.v}</dd>
                </div>
              ))}
            </dl>

            <div className="p-6 sm:p-10">
              <p className="max-w-3xl text-pretty text-[17px] leading-relaxed text-mute">{e.summary}</p>

              <div className="mt-10">
                <TelemetryDemo />
              </div>

              <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] md:grid-cols-2">
                {e.highlights.map((h, i) => (
                  <li key={h.title} className="bg-ink-950 p-6">
                    <p className="flex items-center gap-3">
                      <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-medium text-paper">{h.title}</span>
                    </p>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-mute">{h.body}</p>
                  </li>
                ))}
              </ol>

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
