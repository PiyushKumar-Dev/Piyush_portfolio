import { Code2, Database, LayoutTemplate, Server } from 'lucide-react'
import { csFundamentals, skills } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'

const ICONS = { code: Code2, server: Server, layout: LayoutTemplate, database: Database } as const

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-20 sm:py-24">
      <div className="container-x">
        <SectionHeader id="skills-title" title="Skills" intro="Listed only where a project, the internship or contest work backs it up." />

        <Reveal className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => {
            const Icon = ICONS[g.icon]
            return (
              <div key={g.title} className="bg-ink-950 p-6">
                <h3 className="flex items-center gap-2.5 text-[15px] font-medium text-paper">
                  <Icon size={16} strokeWidth={1.7} className="text-lime" aria-hidden />
                  {g.title}
                </h3>
                <ul className="mt-4 space-y-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="text-[14.5px] text-mute">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </Reveal>
        <p className="mt-5 text-sm text-faint">
          <span className="text-mute">CS fundamentals:</span> {csFundamentals.join(' · ')}
        </p>
      </div>
    </section>
  )
}
