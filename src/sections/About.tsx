import { CircuitBoard, Code2, Puzzle } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { Accent, SectionHeader } from '../components/SectionHeader'

const pillars = [
  {
    icon: CircuitBoard,
    title: 'Electronics roots',
    body: 'A foundation in VLSI, RTL and digital systems — I like understanding how things work underneath.',
  },
  {
    icon: Code2,
    title: 'Software focus',
    body: 'Full-stack web development with React, Node.js, Express, MongoDB and PostgreSQL.',
  },
  {
    icon: Puzzle,
    title: 'Problem solver',
    body: '560+ problems on LeetCode in C++. Data structures and algorithms are how I think through problems.',
  },
]

const facts = [
  { k: 'Degree', v: profile.education.degree },
  { k: 'Institute', v: profile.education.school },
  { k: 'Batch', v: profile.education.period },
  { k: 'CGPA', v: profile.education.cgpa },
  { k: 'Based in', v: profile.location },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          id="about-title"
          index="03"
          eyebrow="About"
          title={
            <>
              An electronics engineer <Accent>who builds software.</Accent>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-6 text-[17px] leading-[1.75] text-mute lg:col-span-7">
            <p className="text-pretty text-xl leading-[1.6] text-paper sm:text-[1.4rem]">
              I'm Piyush — a B.E. Electronics Engineering student specialising in VLSI Design &amp; Technology at
              Bangalore Institute of Technology, focused on becoming a Software Development Engineer.
            </p>
            <p className="text-pretty">
              My degree taught me to think in systems, signals and constraints. Over time I moved towards software, where
              I can take an idea from a blank editor to a working product. Today I build full-stack applications —
              from authentication flows and REST APIs to databases and the interfaces people actually use.
            </p>
            <p className="text-pretty">
              I've applied this on real-world technical work, including an internship at ISRO's U R Rao Satellite Centre,
              where — as the sole intern on the project — I built a real-time vehicle tracking system that runs without
              internet access or third-party map APIs. Alongside projects, I practise competitive programming regularly, because solving hard
              problems is the part of engineering I enjoy most.
            </p>
            
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="surface divide-y divide-white/[0.06] rounded-2xl">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[6.5rem_1fr] gap-4 px-5 py-4 text-sm">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint pt-0.5">{f.k}</dt>
                  <dd className="text-paper/90">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="bg-ink-950 p-6 sm:p-8">
              <p.icon size={20} strokeWidth={1.6} className="text-lime" aria-hidden />
              <h3 className="mt-5 text-base font-medium text-paper">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
