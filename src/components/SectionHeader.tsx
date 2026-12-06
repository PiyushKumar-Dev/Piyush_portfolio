import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  index: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  id?: string
}

export function SectionHeader({ index, eyebrow, title, intro, id }: Props) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_minmax(0,22rem)] md:items-end">
      <div>
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="text-lime">{index}</span>
          <span className="h-px w-8 bg-white/15" aria-hidden />
          {eyebrow}
        </p>
        <h2 id={id} className="text-balance text-3xl font-medium tracking-[-0.03em] text-paper sm:text-4xl md:text-[2.75rem] md:leading-[1.05]">
          {title}
        </h2>
      </div>
      {intro && <p className="text-pretty text-[15px] leading-relaxed text-mute">{intro}</p>}
    </Reveal>
  )
}

/** Serif italic accent used inside headings. */
export const Accent = ({ children }: { children: ReactNode }) => (
  <span className="font-serif font-normal italic tracking-normal text-paper/90">{children}</span>
)
