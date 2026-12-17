import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Headline } from './Headline'

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1240px] px-5 sm:px-8', className)}>{children}</div>
}

interface SectionProps {
  id?: string
  eyebrow?: string
  title?: string
  intro?: ReactNode
  children?: ReactNode
  className?: string
  align?: 'left' | 'center'
  tight?: boolean
}

/** A page section. The header puts the title on the left and the intro beside it on wide screens. */
export function Section({ id, eyebrow, title, intro, children, className, align = 'left', tight }: SectionProps) {
  return (
    <section id={id} className={cn('relative scroll-mt-24', tight ? 'py-12 sm:py-16' : 'py-20 sm:py-28', className)}>
      <Container>
        {(eyebrow || title) && (
          <div
            className={cn(
              'reveal mb-14',
              align === 'center' ? 'mx-auto max-w-3xl text-center' : intro ? 'grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16' : 'max-w-3xl',
            )}
          >
            <div>
              {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
              {title && (
                <h2 className="display text-[2.15rem] text-ink sm:text-5xl">
                  <Headline text={title} />
                </h2>
              )}
            </div>
            {intro && <div className={cn('text-lg leading-relaxed text-soft', align === 'center' && 'mt-5')}>{intro}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}
