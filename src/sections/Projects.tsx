import { ArrowUpRight } from 'lucide-react'
import { profile, projects } from '../data/profile'
import { FeaturedProjectCard, ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Accent, SectionHeader } from '../components/SectionHeader'

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="02"
          eyebrow="Selected work"
          title={
            <>
              Things I've <Accent>designed &amp; built.</Accent>
            </>
          }
          intro="Full-stack products, real-time systems and applied ML. Features below are taken from each project's actual code."
        />

        <div className="space-y-6">
          {featured.map((p, i) => (
            <Reveal key={p.id}>
              <FeaturedProjectCard p={p} index={i + 1} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="h-full">
              <ProjectCard p={p} index={featured.length + i + 1} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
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
