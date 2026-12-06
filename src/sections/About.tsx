import { profile } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'

export function About() {
  const e = profile.education
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 sm:py-24">
      <div className="container-x">
        <SectionHeader id="about-title" title="About" />
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 text-[17px] leading-[1.75] text-mute lg:col-span-8">
            <p className="text-pretty">
              I study Electronics Engineering (VLSI Design &amp; Technology) at {e.school}, and I've chosen software as
              my career. Digital design taught me to think in systems and constraints; software lets me take an idea from
              an empty editor to something people use. Most of my work is full-stack web — Node.js, Express, React and
              MongoDB — plus real-time systems like the tracker I built at ISRO.
            </p>
            <p className="text-pretty">
              I practise competitive programming in C++ every week, because hard problems are the part of engineering I
              enjoy most. I'm looking for SDE internships and full-time roles where I can work on backend and
              full-stack systems.
            </p>
          </div>
          <p className="self-start rounded-xl border border-white/[0.07] px-5 py-4 text-sm leading-relaxed text-mute lg:col-span-4">
            <span className="text-paper">{e.degree}</span>
            <br />
            {e.school} · {e.period} · CGPA {e.cgpa}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
