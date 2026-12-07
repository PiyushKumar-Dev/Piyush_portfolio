import { useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react'
import { profile } from '../data/profile'

// Page images rendered from public/resume.pdf by scripts/render-resume.sh (one WebP per page).
const pages = Object.entries(
  import.meta.glob<string>('../assets/resume/page-*.webp', { eager: true, import: 'default' }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url)

/** Full-screen, in-page résumé reader. Works on phones too (no PDF plugin needed). */
export function ResumeViewer({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [zoom, setZoom] = useState(false) // phones: fit-to-width is small, so offer a 2× reading zoom

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  const btn =
    'inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-[13px] text-paper transition-colors hover:border-white/25 sm:px-4'

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="resume-title" className="fixed inset-0 z-[80] flex flex-col bg-ink-950">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3 sm:px-6">
        <h2 id="resume-title" className="truncate text-[15px] font-medium text-paper">
          Résumé <span className="hidden text-faint sm:inline">— {profile.name}</span>
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            aria-pressed={zoom}
            aria-label={zoom ? 'Fit page to screen' : 'Zoom in to read'}
            className={`${btn} !px-0 w-10 justify-center md:hidden`}
          >
            {zoom ? <ZoomOut size={16} aria-hidden /> : <ZoomIn size={16} aria-hidden />}
          </button>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className={btn}>
            <ExternalLink size={14} aria-hidden /> <span className="hidden sm:inline">Open PDF</span>
            <span className="sr-only sm:hidden">Open PDF in a new tab</span>
          </a>
          <a href={profile.resumeUrl} download="Piyush-Kumar-Resume.pdf" className={`${btn} !border-transparent !bg-lime font-medium !text-ink-950`}>
            <ArrowDownToLine size={14} aria-hidden /> Download
          </a>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close résumé" className={`${btn} !px-0 w-10 justify-center`}>
            <X size={16} aria-hidden />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-3 py-5 sm:px-6 sm:py-8" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className={`mx-auto space-y-4 ${zoom ? 'w-[220%] max-w-none' : 'max-w-[880px]'}`}>
          {pages.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Résumé of ${profile.name}, page ${i + 1} of ${pages.length}. Use "Open PDF" for a text version.`}
              width={1400}
              height={1812}
              className="h-auto w-full rounded-md bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
