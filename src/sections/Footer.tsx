import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 sm:flex-row lg:pb-16 sm:items-center">
        <div>
          <p className="text-sm text-paper">
            {profile.name} <span className="text-faint">— Software Developer</span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-faint">
            © {new Date().getFullYear()} · Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
        <div className="flex items-center gap-1">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full text-faint transition-colors hover:text-paper">
            <GitHubIcon size={16} />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full text-faint transition-colors hover:text-paper">
            <LinkedInIcon size={15} />
          </a>
          <a
            href="#home"
            className="ml-2 inline-flex h-9 items-center gap-2 rounded-full border border-white/10 px-3.5 text-xs text-mute transition-colors hover:border-white/25 hover:text-paper"
          >
            <ArrowUp size={13} aria-hidden /> Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
