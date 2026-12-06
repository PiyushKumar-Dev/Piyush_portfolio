import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Award, BadgeCheck, Satellite } from 'lucide-react'
import { achievements, codingStats, profile } from '../data/profile'
import { CodeChefIcon, GitHubIcon, LeetCodeIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { Accent, SectionHeader } from '../components/SectionHeader'

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView) return
    if (reduce) return setV(to)
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, reduce])

  return (
    <span ref={ref} className="tabular-nums">
      {v}
      <span className="text-lime">{suffix}</span>
    </span>
  )
}

const handle = (url: string) => url.replace(/\/$/, '').split('/').pop()

const profiles = [
  { name: 'LeetCode', href: profile.links.leetcode, Icon: LeetCodeIcon },
  { name: 'CodeChef', href: profile.links.codechef, Icon: CodeChefIcon },
  { name: 'GitHub', href: profile.links.github, Icon: GitHubIcon },
]

const ACH_ICON = { Experience: Satellite, Award: Award, Certification: BadgeCheck } as const

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          id="achievements-title"
          index="05"
          eyebrow="Achievements"
          title={
            <>
              Practice, <Accent>measured.</Accent>
            </>
          }
          intro="Competitive programming keeps my problem-solving sharp — I write my solutions in C++."
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-3">
          {codingStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="group relative bg-ink-950">
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-full flex-col justify-between gap-10 p-7 transition-colors duration-500 hover:bg-white/[0.02] sm:p-8"
              >
                <span className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                  {s.platform}
                  <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </span>
                <span>
                  <span className="block text-5xl font-medium tracking-[-0.04em] text-paper sm:text-6xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </span>
                  <span className="mt-3 block text-sm text-mute">{s.label}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {profiles.map(({ name, href, Icon }, i) => (
            <Reveal key={name} delay={i * 0.06}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="surface group flex items-center gap-4 rounded-2xl px-5 py-4 transition-colors hover:border-white/15"
              >
                <span className="grid size-9 place-items-center rounded-lg border border-white/10 text-paper">
                  <Icon size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-paper">{name}</span>
                  <span className="block truncate font-mono text-[11.5px] text-faint">@{handle(href)}</span>
                </span>
                <ArrowUpRight size={16} className="text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" aria-hidden />
              </a>
            </Reveal>
          ))}
        </div>

        <ul className="mt-16 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {achievements.map((a, i) => {
            const Icon = ACH_ICON[a.tag]
            return (
              <motion.li
                key={a.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group grid items-center gap-4 py-6 sm:grid-cols-[3rem_1fr_auto]"
              >
                  <span className="hidden size-10 place-items-center rounded-full border border-white/10 text-lime sm:grid">
                    <Icon size={16} strokeWidth={1.7} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-medium tracking-tight text-paper">{a.title}</h3>
                    <p className="mt-1 text-sm text-mute">{a.detail}</p>
                  </div>
                  <span className="tag justify-self-start sm:justify-self-end">{a.tag}</span>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
