import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../../config/business'
import { cn } from '../../lib/cn'
import { LOOK } from '../../lib/look'
import { prefersReducedMotion, useCountUp } from '../../lib/motion'
import { Avatar } from '../ui/Avatar'
import { ButtonLink } from '../ui/Button'
import { Headline } from '../ui/Headline'
import { Container } from '../ui/Section'
import { HeroVisual } from '../visuals/HeroVisual'
import { Motif } from './Motif'

const h = business.hero
const [ceo, cto] = business.founders

function Credit({ className }: { className?: string }) {
  return (
    <p className={cn('animate-fade-up text-sm text-faint [animation-delay:760ms]', className)}>
      Built in Nigeria by {ceo!.name} ({ceo!.role}) and {cto!.name} ({cto!.role}).
    </p>
  )
}

function Ctas({ className, light }: { className?: string; light?: boolean }) {
  return (
    <div className={cn('animate-fade-up flex flex-wrap items-center gap-3 [animation-delay:520ms]', className)}>
      <ButtonLink to="/contact?type=demo" size="lg" arrow variant={light ? 'light' : 'primary'}>
        {h.primary}
      </ButtonLink>
      <ButtonLink to="/workspace" size="lg" variant="secondary" className={light ? 'border-on-accent/30 text-on-accent hover:border-on-accent/60 hover:bg-on-accent/10' : undefined}>
        {h.secondary}
      </ButtonLink>
    </div>
  )
}

function Chips({ className }: { className?: string }) {
  return (
    <ul className={cn('animate-fade-up flex flex-wrap gap-x-6 gap-y-2 text-sm [animation-delay:620ms]', className)}>
      {h.chips.map((c) => (
        <li key={c} className="flex items-center gap-2">
          <Check className="h-4 w-4 text-accent2" /> {c}
        </li>
      ))}
    </ul>
  )
}

/* 1. Immersive: dark stage, aurora light, centred type and a tilting glass screen. */
function Immersive() {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <div className="aurora pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <Motif className="-z-10" strong />
      <Container className="text-center">
        <p className="animate-fade-up mx-auto mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-soft hairline">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> {h.eyebrow}
        </p>
        <h1 className="display mx-auto max-w-5xl text-[2.9rem] text-ink sm:text-7xl lg:text-[5.6rem]">
          <Headline text={h.headline} split />
        </h1>
        <p className="animate-fade-up mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-soft [animation-delay:420ms]">{h.sub}</p>
        <Ctas className="mt-10 justify-center" />
        <Chips className="mt-8 justify-center text-soft" />
      </Container>
      <Container className="mt-20">
        <div className="tilt glass-stage mx-auto max-w-4xl animate-scale-in p-3 [animation-delay:350ms] sm:p-5">
          <HeroVisual />
        </div>
        <Credit className="mt-14 text-center" />
      </Container>
    </section>
  )
}

/* 2. Editorial: a masthead spread with a standfirst, a byline and a captioned figure. */
function Editorial() {
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <section className="relative pb-10 pt-40 sm:pt-48">
      <Container>
        <div className="animate-fade-in flex flex-wrap items-center justify-between gap-3 border-y py-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint hairline">
          <span>{h.eyebrow}</span>
          <span>{business.industries.join(' / ')}</span>
          <span>{today}</span>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <h1 className="display text-[3rem] text-ink sm:text-7xl lg:col-span-8 lg:text-[6.2rem]">
            <Headline text={h.headline} split />
          </h1>
          <div className="animate-fade-up flex flex-col justify-end lg:col-span-4 lg:border-l lg:pl-8 hairline [animation-delay:420ms]">
            <p className="dropcap text-lg leading-relaxed text-soft">{h.sub}</p>
            <div className="mt-8 flex items-center gap-3 border-t pt-6 text-sm hairline">
              <span className="flex -space-x-2">
                <Avatar name={ceo!.name} className="h-9 w-9 text-xs ring-2 ring-canvas" />
                <Avatar name={cto!.name} className="h-9 w-9 text-xs ring-2 ring-canvas" />
              </span>
              <span className="text-soft">
                By <span className="text-ink">{ceo!.name}</span>, {ceo!.role}, and <span className="text-ink">{cto!.name}</span>, {cto!.role}.
              </span>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t pt-8 hairline">
          <ButtonLink to="/contact?type=demo" size="lg" arrow>
            {h.primary}
          </ButtonLink>
          <Link to="/workspace" className="animate-fade-up group inline-flex items-center gap-2 text-ink underline decoration-accent2 decoration-2 underline-offset-[6px] [animation-delay:560ms]">
            {h.secondary} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Chips className="text-soft lg:ml-auto" />
        </div>
        <figure className="mt-16">
          <div data-speed="-0.04" className="figure-frame animate-scale-in p-6 [animation-delay:350ms] sm:p-10">
            <div className="mx-auto max-w-3xl">
              <HeroVisual />
            </div>
          </div>
          <figcaption className="mt-4 flex justify-between gap-6 font-mono text-xs text-faint">
            <span>Fig. 1. {business.copy.productIntro}</span>
            <span className="hidden shrink-0 sm:block">{business.domain}</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}

/* 3. Bento: the hero is a grid of live tiles. */
function BentoStat() {
  const s = business.stats[0]!
  const [ref, v] = useCountUp<HTMLSpanElement>(s.value)
  return (
    <div className="tile animate-scale-in flex flex-col justify-between bg-accent2 p-6 text-ink [animation-delay:500ms]">
      <span ref={ref} className="display text-6xl">
        {s.prefix}
        {Math.round(v)}
        {s.suffix}
      </span>
      <span className="mt-4 text-sm">
        <span className="font-medium">{s.label}</span>
        <span className="block opacity-70">{s.note}</span>
      </span>
    </div>
  )
}

function Bento() {
  return (
    <section className="relative pb-10 pt-28 sm:pt-32">
      <Container>
        <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          <div className="tile animate-scale-in relative overflow-hidden bg-surface p-8 sm:p-12 lg:col-span-7 lg:row-span-2">
            <Motif className="opacity-70" />
            <div className="relative">
              <p className="eyebrow mb-8">{h.eyebrow}</p>
              <h1 className="display text-[2.6rem] text-ink sm:text-6xl lg:text-[4.3rem]">
                <Headline text={h.headline} split />
              </h1>
              <p className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-soft [animation-delay:420ms]">{h.sub}</p>
              <Ctas className="mt-10" />
            </div>
          </div>
          <div className="tile animate-scale-in bg-mint p-4 [animation-delay:250ms] sm:p-6 lg:col-span-5">
            <HeroVisual />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <BentoStat />
            <div className="tile on-dark animate-scale-in flex flex-col justify-between bg-accent p-6 text-on-accent [animation-delay:620ms]">
              <span className="flex -space-x-2">
                <Avatar name={ceo!.name} className="h-11 w-11 text-sm ring-2 ring-accent" />
                <Avatar name={cto!.name} className="h-11 w-11 text-sm ring-2 ring-accent" />
              </span>
              <span className="mt-6 text-sm text-on-accent/80">
                Built in Nigeria by <span className="text-on-accent">{ceo!.name}</span> ({ceo!.role}) and <span className="text-on-accent">{cto!.name}</span> ({cto!.role}).
              </span>
            </div>
          </div>
        </div>
        <div className="tile animate-fade-up mt-4 flex flex-wrap items-center justify-between gap-4 border bg-canvas px-6 py-4 hairline [animation-delay:760ms]">
          <Chips className="text-soft" />
          <span className="font-mono text-xs text-faint">{business.industries.join(' · ')}</span>
        </div>
      </Container>
    </section>
  )
}

/* 4. Graphic: poster type, a colour slab and a sticker-like product card. */
function Graphic() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div className="slab pointer-events-none absolute -right-[10%] top-24 -z-10 h-[78%] w-[62%] bg-accent2" aria-hidden />
      <Container>
        <p className="animate-fade-up mb-8 inline-block bg-ink px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-canvas">{h.eyebrow}</p>
        <h1 className="display poster text-ink">
          <Headline text={h.headline} split />
        </h1>
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="animate-fade-up max-w-xl text-xl leading-relaxed text-ink/80 [animation-delay:420ms]">{h.sub}</p>
            <Ctas className="mt-10" />
            <Chips className="mt-8 text-ink/70" />
            <Credit className="mt-10 border-t-2 border-ink pt-5 text-ink/60" />
          </div>
          <div data-speed="-0.08" className="sticker animate-scale-in rotate-2 [animation-delay:350ms]">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  )
}

/* 5. Scenic: a full-height scene with the product rising out of it as you scroll. */
function Scenic() {
  const card = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = card.current
    if (!el || prefersReducedMotion()) return
    let raf = 0
    const on = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)))
      el.style.setProperty('--rise', p.toFixed(3))
    }
    const sched = () => { if (!raf) raf = requestAnimationFrame(on) }
    on()
    window.addEventListener('scroll', sched, { passive: true })
    return () => { window.removeEventListener('scroll', sched); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className="relative">
      <div className="on-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-deep text-on-accent">
        <div className="scene-orbs pointer-events-none absolute inset-0" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <Motif className="text-on-accent" strong />
        <Container className="relative flex flex-1 flex-col items-center justify-center pb-40 pt-36 text-center">
          <p className="animate-fade-up mb-8 text-sm uppercase tracking-[0.24em] text-on-accent/60">{h.eyebrow}</p>
          <h1 className="display max-w-5xl text-[3rem] sm:text-7xl lg:text-[6rem]">
            <Headline text={h.headline} split />
          </h1>
          <p className="animate-fade-up mt-8 max-w-2xl text-lg leading-relaxed text-on-accent/75 [animation-delay:420ms]">{h.sub}</p>
          <Ctas className="mt-10 justify-center" light />
          <a href="#scene" className="animate-fade-up mt-14 grid h-12 w-12 place-items-center rounded-full border border-on-accent/30 [animation-delay:900ms]" aria-label="Scroll to the product">
            <ArrowDown className="h-4 w-4 animate-float" />
          </a>
        </Container>
      </div>
      <Container className="relative -mt-36">
        <div id="scene" ref={card} className="rise-card mx-auto max-w-4xl scroll-mt-24 rounded-card bg-surface p-4 shadow-2xl sm:p-6">
          <HeroVisual />
        </div>
        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <Chips className="justify-center text-soft" />
          <Credit />
        </div>
      </Container>
    </section>
  )
}

export function Hero() {
  switch (LOOK) {
    case 'immersive':
      return <Immersive />
    case 'editorial':
      return <Editorial />
    case 'graphic':
      return <Graphic />
    case 'scenic':
      return <Scenic />
    default:
      return <Bento />
  }
}
