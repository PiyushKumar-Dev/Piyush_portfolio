import { lazy, Suspense, useEffect, useState } from 'react'

const CommandPalette = lazy(() => import('./CommandPalette').then((m) => ({ default: m.CommandPalette })))

/**
 * Keeps the command palette out of the initial bundle: listens for Ctrl/⌘+K (or the
 * `open-palette` event) and only then downloads the palette.
 */
export function PaletteLoader() {
  const [load, setLoad] = useState(false)
  useEffect(() => {
    if (load) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setLoad(true)
      }
    }
    const onOpen = () => setLoad(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-palette', onOpen)
    }
  }, [load])
  return load ? (
    <Suspense fallback={null}>
      <CommandPalette initiallyOpen />
    </Suspense>
  ) : null
}
