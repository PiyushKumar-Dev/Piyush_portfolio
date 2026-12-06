import { ArrowUpRight, Award } from 'lucide-react'
import { profile, projects, teamProject as t } from '../data/profile'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-20 sm:py-24">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          title="Projects"
          intro="Each card says what problem it solves, what I built and the hardest part — all taken from the project's code."
        />

        <div className="space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.id}>
              <ProjectCard p={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <article className="rounded-3xl border border-dashed border-white/10 p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs text-lime">Team project · ML module</p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/[0.07] px-2.5 py-1 text-[11px] text-lime">
                <Award size={12} aria-hidden /> {t.award}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-medium tracking-tight text-paper">{t.title}</h3>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-mute">{t.summary}</p>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-mute">
              <span className="text-paper">My part: </span>
              {t.myPart}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
              {t.stack.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-paper"
          >
            More on GitHub
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
