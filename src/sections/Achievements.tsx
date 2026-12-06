import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react'
import { achievements, codingStats } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'

const handle = (url: string) => url.replace(/\/$/, '').split('/').pop()

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative py-20 sm:py-24">
      <div className="container-x">
        <SectionHeader id="achievements-title" title="Competitive programming & awards" intro="I solve problems in C++ and take LeetCode and CodeChef contests most weeks." />

        <Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-3">
            {codingStats.map((s) => (
              <li key={s.label} className="bg-ink-950">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:bg-white/[0.02] sm:p-7"
                >
                  <span className="flex items-center justify-between text-xs text-faint">
                    {s.platform} · @{handle(s.href)}
                    <ArrowUpRight size={14} className="transition-colors group-hover:text-lime" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-4xl font-medium tracking-[-0.04em] text-paper sm:text-5xl">
                      {s.value}
                      <span className="text-lime">{s.suffix}</span>
                    </span>
                    <span className="mt-2 block text-sm text-mute">{s.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {achievements.map((a, i) => {
              const Icon = i === 0 ? Award : BadgeCheck
              return (
                <li key={a.title} className="surface flex items-center gap-4 rounded-2xl px-5 py-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 text-lime">
                    <Icon size={16} strokeWidth={1.7} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] text-paper">{a.title}</span>
                    <span className="block text-[13px] text-mute">{a.detail}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
