import { ArrowUpRight } from 'lucide-react'
import { profile, projects } from '../data/profile'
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
