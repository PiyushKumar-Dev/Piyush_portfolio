import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  title: ReactNode
  intro?: ReactNode
  id?: string
}

/** Plain section heading: title + optional one-line intro. */
export function SectionHeader({ title, intro, id }: Props) {
  return (
    <Reveal className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[1fr_minmax(0,24rem)] md:items-end">
      <h2 id={id} className="text-balance text-3xl font-medium tracking-[-0.03em] text-paper sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="text-pretty text-[15px] leading-relaxed text-mute">{intro}</p>}
    </Reveal>
  )
}
