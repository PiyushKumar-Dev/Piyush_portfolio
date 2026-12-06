import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDownToLine, ArrowRight, MapPin } from 'lucide-react'
import { cp, profile } from '../data/profile'
import { Button } from '../components/Button'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'

// The interactive terminal is a desktop-only extra: never downloaded on small screens.
const Terminal = lazy(() => import('../components/Terminal').then((m) => ({ default: m.Terminal })))

function useIsDesktop() {
  const q = '(min-width: 1024px)'
  const [ok, setOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setOk(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return ok
}

const stats = [
  { k: 'Interned at', v: 'ISRO', s: 'U R Rao Satellite Centre' },
  { k: 'LeetCode', v: `${cp.solved}+`, s: 'problems solved' },
  { k: 'Max rating', v: String(cp.maxRating), s: 'LeetCode contests' },
]

export function Hero() {
  const desktop = useIsDesktop()
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(ellipse_55%_50%_at_30%_0%,rgba(212,245,106,0.07),transparent_70%)]"
      />

      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-7">
          <a
            href="#contact"
            className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-1.5 pl-2.5 pr-3.5 text-[12.5px] text-mute transition-colors hover:border-lime/30 hover:text-paper"
          >
            <span className="size-2 rounded-full bg-lime" aria-hidden />
            {profile.availability}
            <ArrowRight size={13} className="text-faint transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>

          <h1 id="hero-title" className="text-[3rem] font-medium leading-[0.95] tracking-[-0.045em] text-paper sm:text-7xl lg:text-[5.5rem]">
            {profile.name}
          </h1>
          <p className="mt-3 font-serif text-[2rem] italic leading-tight text-paper/80 sm:text-5xl">
            {profile.role}
            <span className="text-lime not-italic">.</span>
          </p>

          <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-mute sm:text-lg">{profile.intro}</p>

          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-faint">
            <span>{profile.context}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} aria-hidden /> {profile.location}
            </span>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects" iconRight={<ArrowRight size={15} aria-hidden />}>
              View Projects
            </Button>
            <Button
              href={profile.resumeUrl}
              download="Piyush-Kumar-Resume.pdf"
              variant="secondary"
              icon={<ArrowDownToLine size={15} aria-hidden />}
            >
              Download Resume
            </Button>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid size-11 place-items-center rounded-full text-mute transition-colors hover:bg-white/[0.05] hover:text-paper"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-11 place-items-center rounded-full text-mute transition-colors hover:bg-white/[0.05] hover:text-paper"
              >
                <LinkedInIcon size={17} />
              </a>
            </div>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/[0.07] pt-6">
            {stats.map((x, i) => (
              <div key={x.k} className={i ? 'border-l border-white/[0.07] pl-4 sm:pl-6' : 'pr-4'}>
                <dt className="text-[11px] text-faint">{x.k}</dt>
                <dd className="mt-1 text-2xl font-medium tracking-[-0.03em] text-paper sm:text-[1.75rem]">{x.v}</dd>
                <dd className="mt-0.5 text-[12px] leading-snug text-faint">{x.s}</dd>
              </div>
            ))}
          </dl>
        </div>

        {desktop && (
          <div className="relative hidden lg:col-span-5 lg:block">
            <Suspense fallback={<div className="h-[372px] rounded-2xl border border-white/[0.09] bg-[#0a0a0c]/90" />}>
              <Terminal />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  )
}
