import { useEffect, useRef, useState, type HTMLAttributes } from 'react'

type Props = HTMLAttributes<HTMLDivElement>

/**
 * Fades + lifts children in once when they scroll into view.
 * Plain IntersectionObserver + CSS (no animation library). Content is visible without JS,
 * and the CSS reduced-motion rule turns the transition off.
 */
export function Reveal({ className = '', children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Already on screen at load → show immediately (no flash above the fold).
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} data-reveal={shown ? 'in' : 'out'} className={`reveal ${className}`} {...rest}>
      {children}
    </div>
  )
}
