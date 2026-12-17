import { initials } from '../../lib/format'
import { hash } from '../../lib/random'
import { cn } from '../../lib/cn'

const TONES = [
  ['var(--color-accent)', 'var(--color-on-accent)'],
  ['var(--color-accent2)', 'var(--color-ink)'],
  ['var(--color-deep)', 'var(--color-accent3)'],
]

export function Avatar({ name, className }: { name: string; className?: string }) {
  const g = TONES[hash(name) % TONES.length]!
  return (
    <span
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-semibold', className)}
      style={{ background: g[0], color: g[1] }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  )
}
