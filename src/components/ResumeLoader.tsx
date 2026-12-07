import { lazy, Suspense, useCallback, useEffect, useState } from 'react'

const ResumeViewer = lazy(() => import('./ResumeViewer').then((m) => ({ default: m.ResumeViewer })))

/** Link target for every "View résumé" button. Also shareable: yoursite/#resume opens it. */
export const RESUME_HASH = '#resume'

/** Opens the résumé viewer whenever the URL hash is #resume (link click, back button or a shared link). */
export function ResumeLoader() {
  const [open, setOpen] = useState(() => typeof window !== 'undefined' && window.location.hash === RESUME_HASH)

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === RESUME_HASH)
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    if (window.location.hash === RESUME_HASH) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [])

  return open ? (
    <Suspense fallback={null}>
      <ResumeViewer onClose={close} />
    </Suspense>
  ) : null
}
