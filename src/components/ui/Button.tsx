import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light'

const base =
  'btn group inline-flex items-center justify-center gap-2 rounded-btn text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50'
const sizes = { md: 'h-11 px-5', lg: 'h-[3.25rem] pl-6 pr-2 text-[0.95rem]', sm: 'h-9 px-4 text-[0.82rem]' }
const variants: Record<Variant, string> = {
  primary: 'btn-fill bg-accent text-on-accent hover:text-ink',
  secondary: 'border border-ink/15 bg-transparent text-ink hover:border-ink/40 hover:bg-surface',
  ghost: 'text-soft hover:text-ink',
  light: 'btn-fill bg-canvas text-ink',
}

interface Props {
  children: ReactNode
  variant?: Variant
  size?: keyof typeof sizes
  className?: string
  arrow?: boolean
  /** Pull the button toward the pointer. On by default for primary buttons. */
  magnetic?: boolean
}

function Arrow({ size, variant }: { size: keyof typeof sizes; variant: Variant }) {
  if (size === 'lg')
    return (
      <span className={cn('ml-2 grid h-9 w-9 place-items-center rounded-full', variant === 'primary' ? 'bg-on-accent/12' : 'bg-ink/8')}>
        <ArrowRight className="btn-arrow h-4 w-4" />
      </span>
    )
  return <ArrowRight className="btn-arrow h-4 w-4" />
}

export function ButtonLink({ to, children, variant = 'primary', size = 'md', className, arrow, magnetic }: Props & { to: string }) {
  const ext = to.startsWith('mailto:') || to.startsWith('http')
  const mag = magnetic ?? (variant === 'primary' || variant === 'light')
  const cls = cn(base, sizes[size], variants[variant], !arrow && size === 'lg' && 'pr-6', mag && 'magnetic', className)
  const inner = (
    <>
      {children}
      {arrow && <Arrow size={size} variant={variant} />}
    </>
  )
  return ext ? (
    <a href={to} className={cls}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  )
}

export function Button({ children, variant = 'primary', size = 'md', className, arrow, magnetic, ...rest }: Props & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, sizes[size], variants[variant], !arrow && size === 'lg' && 'pr-6', magnetic && 'magnetic', className)} {...rest}>
      {children}
      {arrow && <Arrow size={size} variant={variant} />}
    </button>
  )
}
