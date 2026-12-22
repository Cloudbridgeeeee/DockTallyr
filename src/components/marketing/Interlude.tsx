import { business } from '../../config/business'
import { cn } from '../../lib/cn'
import { LOOK } from '../../lib/look'
import { useCountUp } from '../../lib/motion'
import { Avatar } from '../ui/Avatar'
import { Container } from '../ui/Section'

const b = business
const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` })

function Count({ s, className }: { s: (typeof b.stats)[number]; className?: string }) {
  const [ref, v] = useCountUp<HTMLSpanElement>(s.value)
  return (
    <span ref={ref} className={className}>
      {s.prefix}
      {Math.round(v)}
      <span className="text-accent2">{s.suffix}</span>
    </span>
  )
}

/** Immersive: one glowing row of numbers, drawn in as you reach it. */
function Glow() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="aurora pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden />
      <Container>
        <div className="grid gap-px overflow-hidden rounded-card border hairline sm:grid-cols-2 lg:grid-cols-4">
          {b.stats.map((s, i) => (
            <div key={s.label} className="reveal bg-surface/60 p-8 backdrop-blur" style={d(i * 120)}>
              <Count s={s} className="display block text-6xl text-ink" />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-accent">{s.label}</p>
              <p className="mt-2 text-sm text-soft">{s.note}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/** Editorial: a pull quote from each founder, set like a magazine spread. */
function Quotes() {
  const people = b.founders.slice(0, 2).filter((f) => f.quote)
  if (!people.length) return null
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className={cn('grid gap-12 border-y py-14 hairline', people.length > 1 && 'lg:grid-cols-2 lg:divide-x lg:divide-hairline')}>
          {people.map((f, i) => (
            <figure key={f.name} className={cn('reveal', i === 1 && 'lg:pl-12')} style={d(i * 160)}>
              <blockquote className="display text-3xl italic leading-[1.15] text-ink sm:text-4xl">
                <span className="mr-1 text-accent2">“</span>
                {f.quote}
                <span className="text-accent2">”</span>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 text-sm">
                <Avatar name={f.name} className="h-10 w-10 text-sm" />
                <span>
                  <span className="block font-medium text-ink">{f.name}</span>
                  <span className="text-faint">{f.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}

/** Bento: the key numbers as tiles of different sizes. */
function Tiles() {
  const spans = ['lg:col-span-2 lg:row-span-2', '', '', 'lg:col-span-2']
  const tones = ['bg-accent text-on-accent on-dark', 'bg-surface', 'bg-accent3', 'bg-mint']
  return (
    <section className="py-16">
      <Container>
        <div className="grid auto-rows-[minmax(150px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {b.stats.map((s, i) => (
            <div key={s.label} className={cn('reveal reveal-zoom tile flex flex-col justify-between p-7', spans[i], tones[i])} style={d(i * 90)}>
              <Count s={s} className={cn('display block', i === 0 ? 'text-8xl' : 'text-5xl')} />
              <div>
                <p className="mt-6 font-medium">{s.label}</p>
                <p className="mt-1 text-sm opacity-70">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/** Graphic: a tilted ticker band carrying the tagline. */
function Ticker() {
  const words = [b.tagline, ...b.hero.chips]
  const row = [...words, ...words, ...words]
  return (
    <section className="relative overflow-hidden py-16" aria-hidden>
      <div className="-mx-4 -rotate-2 border-y-2 border-ink bg-accent2 py-5">
        <div className="flex w-max animate-marquee gap-10">
          {row.map((w, i) => (
            <span key={i} className="display flex items-center gap-10 whitespace-nowrap text-4xl text-ink sm:text-6xl">
              {w}
              <span className="inline-block h-5 w-5 rotate-45 bg-ink" />
            </span>
          ))}
        </div>
      </div>
      <div className="-mx-4 mt-3 rotate-1 bg-ink py-3">
        <div className="flex w-max animate-marquee gap-8 [animation-direction:reverse]">
          {[...b.marquee, ...b.marquee].map((w, i) => (
            <span key={i} className="whitespace-nowrap font-mono text-sm uppercase tracking-[0.2em] text-canvas">
              {w} /
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Scenic: a full-bleed band with the tagline drifting over the motif. */
function Band() {
  return (
    <section className="on-dark relative overflow-hidden bg-deep py-32 text-on-accent sm:py-44">
      <div className="scene-orbs pointer-events-none absolute inset-0" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <Container className="relative">
        <p data-speed="0.12" className="reveal display mx-auto max-w-5xl text-center text-5xl sm:text-7xl">
          {b.tagline}
        </p>
        <p className="reveal mx-auto mt-8 max-w-xl text-center text-on-accent/70" style={d(200)}>
          {b.description}
        </p>
      </Container>
    </section>
  )
}

export function Interlude() {
  switch (LOOK) {
    case 'immersive':
      return <Glow />
    case 'editorial':
      return <Quotes />
    case 'graphic':
      return <Ticker />
    case 'scenic':
      return <Band />
    default:
      return <Tiles />
  }
}
