import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  icon?: ReactNode
  iconRight?: ReactNode
}

const styles: Record<Variant, string> = {
  primary:
    'bg-lime text-ink-950 hover:bg-[#e0fb86] shadow-[0_0_0_1px_rgba(212,245,106,0.4),0_8px_30px_-8px_rgba(212,245,106,0.45)]',
  secondary: 'bg-white/[0.04] text-paper border border-white/10 hover:bg-white/[0.08] hover:border-white/20',
  ghost: 'text-mute hover:text-paper',
}

export function Button({ variant = 'primary', icon, iconRight, children, className = '', ...rest }: Props) {
  return (
    <a
      className={`group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-300 ease-out active:scale-[0.98] ${styles[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
      {iconRight && (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">{iconRight}</span>
      )}
    </a>
  )
}
