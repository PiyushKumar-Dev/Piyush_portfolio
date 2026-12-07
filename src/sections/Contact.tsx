import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, FileText, Loader2, Mail, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { RESUME_HASH } from '../components/ResumeLoader'

const row = 'surface group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-white/15'
const field =
  'w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-[16px] text-paper placeholder:text-faint transition-colors focus:border-lime/50 focus:bg-white/[0.04] focus:outline-none sm:text-[15px]'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; text: string }

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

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

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('botcheck')) return // hidden field: only bots fill it
    if (!profile.web3formsKey) {
      setStatus({ kind: 'error', text: 'The contact form is not set up yet.' })
      return
    }
    const name = String(data.get('name') || '').trim()
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `Portfolio message from ${name || 'a visitor'}`,
          from_name: 'Portfolio contact form',
          name,
          email: String(data.get('email') || '').trim(), // Web3Forms sets this as Reply-To
          message: String(data.get('message') || '').trim(),
        }),
      })
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string }
      if (res.ok && json.success) {
        setStatus({ kind: 'sent' })
        form.reset()
      } else {
        setStatus({ kind: 'error', text: 'The message could not be sent.' })
      }
    } catch {
      setStatus({ kind: 'error', text: 'The message service is temporarily unavailable.' })
    }
  }

  const links = [
    { name: 'LinkedIn', sub: 'piyush-kumar-70073b204', href: profile.links.linkedin, Icon: LinkedInIcon, external: true },
    { name: 'GitHub', sub: 'PiyushKumar-Dev', href: profile.links.github, Icon: GitHubIcon, external: true },
    { name: 'Résumé', sub: 'View online or download', href: RESUME_HASH, Icon: FileText, external: false },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <h2 id="contact-title" className="max-w-3xl text-balance text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-paper sm:text-6xl">
            Let's talk.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-mute">
            I'm looking for software engineering internships and full-time SDE roles. Send a message below — it comes
            straight to my inbox — or email me directly.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <div className={row}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 text-lime">
                <Mail size={17} aria-hidden />
              </span>
              <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate text-[15px] text-paper transition-colors hover:text-lime">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/10 px-3.5 text-sm text-mute transition-colors hover:border-white/25 hover:text-paper"
              >
                {copied ? <Check size={15} className="text-lime" aria-hidden /> : <Copy size={15} aria-hidden />}
                <span className="sr-only">{copied ? 'Email copied' : 'Copy email address'}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email copied to clipboard' : ''}
              </span>
            </div>

            {links.map(({ name, sub, href, Icon, external }) => (
              <a key={name} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className={row}>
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

          <Reveal className="lg:col-span-7">
            <form onSubmit={onSubmit} className="surface h-full rounded-2xl p-6 sm:p-8" aria-labelledby="contact-form-title">
              <h3 id="contact-form-title" className="text-lg font-medium text-paper">
                Send me a message
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[13px] text-mute">Your name</span>
                  <input name="name" required maxLength={100} autoComplete="name" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[13px] text-mute">Your email (so I can reply)</span>
                  <input name="email" type="email" required maxLength={150} autoComplete="email" className={field} />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-[13px] text-mute">Message</span>
                <textarea name="message" required minLength={10} maxLength={4000} rows={6} className={`${field} resize-y`} />
              </label>
              {/* Honeypot: hidden from people, filled by bots */}
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm" role="status" aria-live="polite">
                  {status.kind === 'sent' && <span className="text-lime">Thanks — your message has been sent. I'll reply by email.</span>}
                  {status.kind === 'error' && (
                    <span className="text-[#ff9b9b]">
                      {status.text} Please email me at{' '}
                      <a className="underline" href={`mailto:${profile.email}`}>
                        {profile.email}
                      </a>
                      .
                    </span>
                  )}
                </p>
                <button
                  type="submit"
                  disabled={status.kind === 'sending'}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-[#e0fb86] disabled:opacity-60"
                >
                  {status.kind === 'sending' ? <Loader2 size={15} className="animate-spin" aria-hidden /> : <Send size={14} aria-hidden />}
                  {status.kind === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
