import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'

const field =
  'w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-[15px] text-paper placeholder:text-faint/80 transition-colors focus:border-lime/50 focus:bg-white/[0.04] focus:outline-none'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); fall back to a hidden textarea.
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

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '').trim()
    const company = String(data.get('company') || '').trim()
    const msg = String(data.get('message') || '').trim()
    const subject = encodeURIComponent(`Opportunity for Piyush${name ? ` — from ${name}` : ''}`)
    const body = encodeURIComponent(`${msg}\n\n— ${name}${company ? `, ${company}` : ''}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(212,245,106,0.08),transparent_65%)]" />
      </div>
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="text-lime">06</span>
            <span className="h-px w-8 bg-white/15" aria-hidden />
            Contact
          </p>
          <h2
            id="contact-title"
            className="max-w-4xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-paper sm:text-6xl lg:text-7xl"
          >
            Have an interesting <span className="font-serif font-normal italic tracking-normal">opportunity</span> or idea?
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-mute">
            I'm looking for software engineering internships and full-time roles. If you're building something
            meaningful, I'd love to hear about it.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="surface rounded-2xl p-6">
              <p className="eyebrow">Email</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <a href={`mailto:${profile.email}`} className="truncate text-lg text-paper transition-colors hover:text-lime">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="relative grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-mute transition-colors hover:border-white/25 hover:text-paper"
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'ok' : 'copy'}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.15 }}
                    >
                      {copied ? <Check size={15} className="text-lime" /> : <Copy size={15} />}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email copied to clipboard' : ''}
              </p>
            </div>

            {[
              { name: 'LinkedIn', sub: 'piyush-kumar-70073b204', href: profile.links.linkedin, Icon: LinkedInIcon },
              { name: 'GitHub', sub: 'PiyushKumar-Dev', href: profile.links.github, Icon: GitHubIcon },
            ].map(({ name, sub, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="surface group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-white/15"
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

          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="surface h-full rounded-2xl p-6 sm:p-8" aria-label="Send a message">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[13px] text-mute">Your name</span>
                  <input name="name" required autoComplete="name" placeholder="Jane Doe" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[13px] text-mute">Company / team</span>
                  <input name="company" autoComplete="organization" placeholder="Optional" className={field} />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-[13px] text-mute">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about the role or idea…"
                  className={`${field} resize-none`}
                />
              </label>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="flex items-center gap-2 text-xs text-faint">
                  <Mail size={13} aria-hidden /> Opens in your email app.
                </p>
                <button
                  type="submit"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-[#e0fb86] active:scale-[0.98]"
                >
                  {sent ? 'Draft opened' : 'Send message'}
                  <Send size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
