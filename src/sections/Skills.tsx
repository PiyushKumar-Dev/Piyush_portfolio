import { Boxes, Brain, Code2, Cpu, Database, GitBranch, LayoutTemplate, Server, ShieldCheck } from 'lucide-react'
import { skills } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { Accent, SectionHeader } from '../components/SectionHeader'

const ICONS = {
  code: Code2,
  server: Server,
  layout: LayoutTemplate,
  database: Database,
  cpu: Cpu,
  shield: ShieldCheck,
  git: GitBranch,
  boxes: Boxes,
  brain: Brain,
} as const

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="04"
          eyebrow="Toolkit"
          title={
            <>
              The stack I <Accent>reach for.</Accent>
            </>
          }
          intro="From C++ for problem-solving to Node, React and Flask for products — plus the tooling to test, ship and debug them."
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => {
            const Icon = ICONS[g.icon]
            return (
              <Reveal key={g.title} delay={(i % 3) * 0.06} className="group relative bg-ink-950 p-6 transition-colors duration-500 hover:bg-ink-900 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-lime transition-colors group-hover:border-lime/30">
                      <Icon size={16} strokeWidth={1.7} aria-hidden />
                    </span>
                    <h3 className="text-[15px] font-medium text-paper">{g.title}</h3>
                  </div>
                  <span className="font-mono text-[11px] text-faint">{String(g.items.length).padStart(2, '0')}</span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1.5 font-mono text-[11.5px] text-paper/80 transition-colors duration-300 group-hover:border-white/[0.14]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
