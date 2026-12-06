import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'

const row =
  'surface group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-white/15'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // Clipboard API unavailable (insecure context / sandbox): fall back to a hidden textarea.
      const t = document.createElement('textarea')
      t.value = profile.email
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const links = [
    { name: 'LinkedIn', sub: 'piyush-kumar-70073b204', href: profile.links.linkedin, Icon: LinkedInIcon, download: undefined },
    { name: 'GitHub', sub: 'PiyushKumar-Dev', href: profile.links.github, Icon: GitHubIcon, download: undefined },
    { name: 'Résumé', sub: 'PDF', href: profile.resumeUrl, Icon: ArrowDownToLine, download: 'Piyush-Kumar-Resume.pdf' },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <h2 id="contact-title" className="max-w-3xl text-balance text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-paper sm:text-6xl">
            Let's talk.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-mute">
            I'm looking for software engineering internships and full-time SDE roles. Email is the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
          <div className={`${row} md:col-span-2`}>
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 text-lime">
              <Mail size={17} aria-hidden />
            </span>
            <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate text-base text-paper transition-colors hover:text-lime sm:text-xl">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-mute transition-colors hover:border-white/25 hover:text-paper"
            >
              {copied ? <Check size={15} className="text-lime" aria-hidden /> : <Copy size={15} aria-hidden />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
              <span className="sr-only sm:hidden">{copied ? 'Email copied' : 'Copy email address'}</span>
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email copied to clipboard' : ''}
            </span>
          </div>

          {links.map(({ name, sub, href, Icon, download }) => (
            <a
              key={name}
              href={href}
              {...(download ? { download } : { target: '_blank', rel: 'noreferrer' })}
              className={`${row} ${name === 'Résumé' ? 'md:col-span-2' : ''}`}
            >
              <span className="grid size-10 place-items-center rounded-xl border border-white/10 text-paper">
                <Icon size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] text-paper">{name}</span>
                <span className="block truncate font-mono text-xs text-faint">{sub}</span>
              </span>
              <ArrowUpRight size={18} className="text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" aria-hidden />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
