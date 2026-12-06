import { useEffect, useState, type RefObject } from 'react'

/** True while the element is (mostly) on screen. Used to pause live demos when scrolled away. */
export function useInViewport(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
      rootMargin: '0px 0px -10% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return inView
}
