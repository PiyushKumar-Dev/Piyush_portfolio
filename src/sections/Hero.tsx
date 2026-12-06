import { motion } from 'motion/react'
import { ArrowDown, ArrowDownToLine, ArrowRight, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { Button } from '../components/Button'
import { Terminal } from '../components/Terminal'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'

const ease = [0.16, 1, 0.3, 1] as const
const item = (delay: number) => ({
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease },
})

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* Background: grid, soft drifting light, grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="animate-drift absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,245,106,0.10),transparent_60%)] blur-2xl" />
        <div className="animate-drift absolute -right-40 top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.07),transparent_60%)] blur-2xl [animation-delay:-9s]" />
        <div className="noise absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-14 pb-20 lg:grid-cols-12 lg:gap-10 lg:pb-16">
        <div className="lg:col-span-7">
          <motion.a
            href="#contact"
            {...item(0.05)}
            className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-1.5 pl-2.5 pr-3.5 text-[12.5px] text-mute transition-colors hover:border-lime/30 hover:text-paper"
          >
            <span className="relative flex size-2">
              <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-lime" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            {profile.availability}
            <ArrowRight size={13} className="text-faint transition-transform group-hover:translate-x-0.5" aria-hidden />
          </motion.a>

          <motion.h1
            id="hero-title"
            {...item(0.12)}
            className="text-balance text-[2.75rem] font-medium leading-[0.98] tracking-[-0.045em] text-paper sm:text-6xl lg:text-[5.25rem]"
          >
            Building ideas <br className="hidden sm:block" />
            <span className="font-serif font-normal italic tracking-[-0.01em] text-paper/95">into software</span>
            <span className="text-lime">.</span>
          </motion.h1>

          <motion.p {...item(0.22)} className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-mute sm:text-lg">
            {profile.subheading}
          </motion.p>

          <motion.div {...item(0.3)} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-faint">
            <span>{profile.roles.join('  /  ')}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} aria-hidden /> {profile.location}
            </span>
          </motion.div>

          <motion.div {...item(0.38)} className="mt-10 flex flex-wrap items-center gap-3">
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
          </motion.div>

          <motion.dl {...item(0.46)} className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/[0.07] pt-6">
            {[
              { k: 'Interned at', v: 'ISRO', s: 'U R Rao Satellite Centre' },
              { k: 'LeetCode', v: '560+', s: 'problems solved' },
              { k: 'Max rating', v: '1714', s: 'LeetCode contests' },
            ].map((x, i) => (
              <div key={x.k} className={i ? 'border-l border-white/[0.07] pl-4 sm:pl-6' : 'pr-4'}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">{x.k}</dt>
                <dd className="mt-1.5 text-2xl font-medium tracking-[-0.03em] text-paper sm:text-[1.75rem]">{x.v}</dd>
                <dd className="mt-0.5 text-[11.5px] leading-snug text-faint">{x.s}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          className="relative lg:col-span-5"
        >
          <div aria-hidden className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-b from-lime/20 via-white/5 to-transparent opacity-60 blur-xl" />
          <Terminal />
        </motion.div>
      </div>

      <div className="container-x hidden pb-10 lg:block">
        <a href="#about" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint transition-colors hover:text-mute">
          <ArrowDown size={13} aria-hidden /> Scroll
        </a>
      </div>
    </section>
  )
}
