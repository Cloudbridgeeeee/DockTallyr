import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../../config/business'
import { cn } from '../../lib/cn'
import { isFlagged, makeRecords, makeSeries } from '../../lib/data'
import { fmtDate } from '../../lib/format'
import { Icon } from '../../lib/icons'
import { prefersReducedMotion, useCountUp, useTicker } from '../../lib/motion'
import { Avatar } from '../ui/Avatar'
import { ButtonLink } from '../ui/Button'
import { Headline } from '../ui/Headline'
import { Container, Section } from '../ui/Section'

const b = business
const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` })

/* ---------- Marquee (kept for compatibility, no longer on the home page) ---------- */
export function Marquee() {
  const items = [...b.marquee, ...b.marquee]
  return (
    <div className="marquee-mask relative overflow-hidden border-y py-5 hairline">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-sm text-faint">
            {m}
            <span className="h-1 w-1 rounded-full bg-accent2" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- Stats ---------- */
function Stat({ s, i }: { s: (typeof b.stats)[number]; i: number }) {
  const [ref, v] = useCountUp<HTMLParagraphElement>(s.value)
  return (
    <div className="reveal border-t py-8 hairline" style={d(i * 90)}>
      <p ref={ref} className="display text-5xl text-ink">
        {s.prefix}
        {Math.round(v)}
        <span className="text-accent2">{s.suffix}</span>
      </p>
      <p className="mt-3 text-sm font-medium text-ink">{s.label}</p>
      <p className="mt-1 text-sm text-faint">{s.note}</p>
    </div>
  )
}

export function Stats() {
  return (
    <Container className="py-6">
      <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {b.stats.map((s, i) => (
          <Stat key={s.label} s={s} i={i} />
        ))}
      </div>
    </Container>
  )
}

/* ---------- Problem ---------- */
const TILTS = [-4, 3, -2, 5, -3, 2, -1, 4]
const TONES = ['bg-surface', 'bg-surface', 'bg-accent3/70', 'bg-surface', 'bg-mint', 'bg-surface', 'bg-accent3/70', 'bg-surface']
const messyFiles = b.copy.files.map((name, i) => ({ name, tilt: TILTS[i % TILTS.length]!, tone: TONES[i % TONES.length]! }))

export function Problem() {
  const p = b.problem
  return (
    <section id="problem" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-6">{p.eyebrow}</p>
            <h2 className="display text-[2.15rem] text-ink sm:text-5xl lg:text-[3.4rem]">
              <Headline text={p.heading} />
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-soft">{p.intro}</p>
          </div>
          <div className="reveal reveal-right relative min-h-[320px]" aria-hidden>
            <div className="absolute inset-0 rounded-card border border-dashed hairline" />
            <p className="absolute left-5 top-4 font-mono text-[0.7rem] text-faint">{b.copy.filesPath}</p>
            <div className="stagger relative flex h-full flex-wrap content-center items-center justify-center gap-3 px-6 py-14">
              {messyFiles.map((f) => (
                <span
                  key={f.name}
                  className={cn('rounded-xl border px-3.5 py-2 font-mono text-xs text-soft shadow-[0_10px_24px_-18px_rgb(17_33_31/0.6)] transition-transform duration-500 hover:rotate-0 hairline', f.tone)}
                  style={{ rotate: `${f.tilt}deg` }}
                >
                  {f.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <ol className={cn('mt-20 grid gap-x-10 gap-y-10', p.points.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : p.points.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
          {p.points.map((pt, i) => (
            <li key={pt.title} className="reveal border-t pt-6 hairline" style={d(i * 110)}>
              <span className="font-mono text-xs text-accent2">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{pt.title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{pt.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

/* ---------- Solution (before / after) ---------- */
export function Solution() {
  const s = b.solution
  return (
    <Section id="solution" eyebrow="What changes" title={s.heading} intro={s.body}>
      <div className="grid overflow-hidden rounded-card border hairline lg:grid-cols-2">
        <div className="reveal bg-raised/50 p-8 sm:p-10">
          <p className="mb-7 text-sm font-medium text-faint">Today</p>
          <ul className="space-y-4">
            {s.before.map((x) => (
              <li key={x} className="flex gap-3 text-soft">
                <Minus className="mt-1 h-4 w-4 shrink-0 text-faint" /> {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal on-dark bg-accent p-8 text-on-accent sm:p-10" style={d(120)}>
          <p className="mb-7 text-sm font-medium text-accent3">With {b.name}</p>
          <ul className="space-y-4">
            {s.after.map((x) => (
              <li key={x} className="flex gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent2" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

/* ---------- Features: an auto-advancing explorer ---------- */
const STATUS_STYLE = {
  'In the demo': 'bg-good/10 text-good',
  Pilot: 'bg-accent3/80 text-ink',
  Roadmap: 'bg-ink/6 text-soft',
} as const

const FEATURE_MS = 6500

export function Features({ full }: { full?: boolean }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [run, setRun] = useState(0)
  const f = b.features[i]!

  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const t = window.setTimeout(() => {
      setI((n) => (n + 1) % b.features.length)
      setRun((r) => r + 1)
    }, FEATURE_MS)
    return () => window.clearTimeout(t)
  }, [i, paused, run])

  const pick = (k: number) => {
    setI(k)
    setRun((r) => r + 1)
  }

  return (
    <Section id="features" eyebrow="What it does" title={b.copy.featuresTitle} intro={b.description}>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="reveal" role="tablist" aria-label="Features">
          {b.features.map((x, k) => (
            <button
              key={x.title}
              role="tab"
              aria-selected={k === i}
              onClick={() => pick(k)}
              className={cn('group relative block w-full border-t py-5 text-left transition-colors hairline', k === i ? 'text-ink' : 'text-faint hover:text-soft')}
            >
              <span className="flex items-baseline gap-4">
                <span className={cn('font-mono text-xs transition-colors', k === i ? 'text-accent2' : '')}>0{k + 1}</span>
                <span className="text-xl font-medium tracking-tight sm:text-2xl">{x.title}</span>
              </span>
              <span className="absolute inset-x-0 -bottom-px z-10 h-0.5 overflow-hidden">
                {k === i && (
                  <span
                    key={`${run}-${paused}`}
                    className="block h-full origin-left bg-accent"
                    style={{ animation: paused ? 'none' : `bar-grow ${FEATURE_MS}ms linear both`, transform: paused ? 'scaleX(1)' : undefined }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="reveal reveal-right relative overflow-hidden rounded-card bg-accent text-on-accent on-dark" style={d(120)}>
          <div className="ruled absolute inset-0 opacity-70" aria-hidden />
          <div key={i} className="relative flex h-full flex-col p-8 sm:p-10">
            <div className="flex animate-fade-up items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-on-accent/10 text-accent3">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <span className={cn('rounded-full px-3 py-1 text-xs font-medium', f.status === 'In the demo' ? 'bg-on-accent/12 text-on-accent' : 'bg-accent2 text-ink')}>{f.status}</span>
            </div>
            <h3 className="display mt-10 animate-fade-up text-3xl [animation-delay:60ms] sm:text-4xl">{f.title}</h3>
            <p className="mt-5 max-w-lg animate-fade-up text-lg leading-relaxed text-on-accent/75 [animation-delay:120ms]">{f.body}</p>
            <ul className="mt-auto grid gap-2 pt-10 sm:grid-cols-3">
              {f.bullets.map((x, k) => (
                <li key={x} className="animate-fade-up rounded-xl border border-on-accent/15 px-4 py-3 text-sm" style={{ animationDelay: `${200 + k * 80}ms` }}>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {full ? (
        <div className="mt-20 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {b.features.map((x, k) => (
            <div key={x.title} className="reveal border-t pt-6 hairline" style={d((k % 3) * 90)}>
              <div className="flex items-center justify-between">
                <Icon name={x.icon} className="h-5 w-5 text-accent" />
                <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', STATUS_STYLE[x.status])}>{x.status}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{x.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft">{x.body}</p>
              <ul className="mt-4 space-y-1.5">
                {x.bullets.map((y) => (
                  <li key={y} className="flex gap-2 text-sm text-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent2" /> {y}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="reveal mt-10">
          <Link to="/product" className="link inline-flex items-center gap-1.5 text-sm font-medium">
            See every feature in detail <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </Section>
  )
}

/* ---------- Workflow: a numbered timeline with a line that draws as you scroll ---------- */
export function Workflow() {
  const ref = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      setProgress(1)
      return
    }
    let raf = 0
    const on = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        const p = (vh * 0.75 - r.top) / r.height
        setProgress(Math.max(0, Math.min(1, p)))
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [])

  const n = b.steps.length
  return (
    <Section id="how" eyebrow="How it works" title={b.copy.workflowTitle}>
      <ol ref={ref} className={cn('relative grid gap-12 lg:gap-8', n === 5 ? 'lg:grid-cols-5' : n === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
        <span className="absolute left-[1.15rem] top-2 bottom-2 w-px bg-ink/10 lg:left-0 lg:right-0 lg:top-[1.15rem] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden />
        <span
          className="absolute left-[1.15rem] top-2 w-px origin-top bg-accent2 lg:hidden"
          style={{ height: `calc((100% - 1rem) * ${progress})` }}
          aria-hidden
        />
        <span className="absolute left-0 top-[1.15rem] hidden h-px origin-left bg-accent2 lg:block" style={{ width: `${progress * 100}%` }} aria-hidden />
        {b.steps.map((s, i) => {
          const lit = progress >= (i + 0.2) / n
          return (
            <li key={s.title} className="relative pl-14 lg:pl-0 lg:pt-14">
              <span
                className={cn(
                  'absolute left-0 top-0 grid h-[2.3rem] w-[2.3rem] place-items-center rounded-full border font-mono text-xs transition-all duration-500',
                  lit ? 'border-accent bg-accent text-on-accent' : 'bg-canvas text-faint hairline',
                )}
              >
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{s.body}</p>
              <p className="mt-4 text-sm leading-relaxed text-faint">{s.detail}</p>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

/* ---------- Product showcase ---------- */
export function Showcase() {
  const w = b.workspace
  const records = useMemo(() => makeRecords(w, b.slug, 24), [])
  const series = useMemo(() => makeSeries(w, b.slug, 12, 4), [])
  const tabs = ['Review queue', 'Trends', `${w.entity.singular} detail`]
  const [tab, setTab] = useState(0)
  const pending = records.filter((r) => r.finding.state === 'pending').slice(0, 5)
  const rec = records.find((r) => w.metrics.some((m) => isFlagged(m, r.metrics[m.key]!))) ?? records[0]!
  const vals = series.map((p) => p.actual ?? p.forecast ?? 0)
  const max = Math.max(...vals) * 1.1
  const min = Math.min(...vals) * 0.85
  const y = (v: number) => 150 - ((v - min) / (max - min)) * 140
  return (
    <section id="product-tour" className="relative scroll-mt-24 bg-raised/60 py-20 sm:py-28">
      <Container>
        <div className="reveal mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5">See it working</p>
            <h2 className="display text-[2.15rem] text-ink sm:text-5xl">
              <Headline text={`A look inside the *${w.title.toLowerCase()}*.`} />
            </h2>
          </div>
          <div className="inline-flex self-start rounded-full border bg-surface p-1 hairline lg:self-auto" role="tablist">
            {tabs.map((t, i) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={cn('rounded-full px-4 py-2 text-sm transition', tab === i ? 'bg-ink text-canvas' : 'text-soft hover:text-ink')}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="reveal reveal-zoom panel overflow-hidden" data-cursor="Demo data">
          <div className="flex items-center gap-2 border-b px-5 py-3 hairline">
            <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
            <span className="ml-3 truncate font-mono text-xs text-faint">{w.org}</span>
          </div>
          <div key={tab} className="animate-fade-in min-h-[300px] p-5 sm:p-8">
            {tab === 0 && (
              <div>
                <div className="hidden grid-cols-[110px_1fr_180px_70px_auto] gap-4 px-4 pb-3 text-xs text-faint sm:grid">
                  <span>ID</span>
                  <span>{w.entity.singular}</span>
                  <span>Check</span>
                  <span>Score</span>
                  <span />
                </div>
                <div className="space-y-1.5">
                  {pending.map((r, i) => (
                    <div key={r.id} className="animate-fade-up grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl border bg-canvas/60 px-4 py-3 hairline sm:grid-cols-[110px_1fr_180px_70px_auto]" style={{ animationDelay: `${i * 70}ms` }}>
                      <span className="font-mono text-xs text-faint">{r.id}</span>
                      <span className="truncate text-sm text-ink">
                        {r.name} <span className="text-faint">· {r.category}</span>
                      </span>
                      <span className="hidden truncate text-sm text-soft sm:block">{r.finding.type}</span>
                      <span className="hidden font-mono text-xs text-soft sm:block">{Math.round(r.finding.confidence * 100)}%</span>
                      <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-on-accent">{w.findings.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 1 && (
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-medium text-ink">{w.series.label}</p>
                  <span className="flex gap-4 text-xs text-soft">
                    <span className="flex items-center gap-1.5">
                      <span className="h-0.5 w-4 bg-accent2" /> Actual
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-0.5 w-4 border-t-2 border-dashed border-accent" /> {w.series.forecastLabel}
                    </span>
                  </span>
                </div>
                <svg viewBox="0 0 620 160" className="w-full">
                  {[30, 70, 110, 150].map((g) => (
                    <line key={g} x1="0" x2="620" y1={g} y2={g} stroke="var(--color-ink)" strokeOpacity=".06" />
                  ))}
                  {series.map((p, i) => (p.band ? <rect key={i} x={i * 50 + 10} y={y(p.band[1])} width="30" height={Math.max(2, y(p.band[0]) - y(p.band[1]))} rx="4" fill="var(--color-accent)" opacity=".1" /> : null))}
                  <polyline points={series.filter((p) => p.actual !== null).map((p, i) => `${i * 50 + 25},${y(p.actual!)}`).join(' ')} fill="none" stroke="var(--color-accent2)" strokeWidth="2.5" strokeLinejoin="round" />
                  <polyline points={series.map((p, i) => (p.forecast !== null ? `${i * 50 + 25},${y(p.forecast)}` : '')).filter(Boolean).join(' ')} fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeDasharray="6 6" />
                  {series.map((p, i) => (
                    <circle key={i} cx={i * 50 + 25} cy={y(p.actual ?? p.forecast!)} r="3.5" fill="var(--color-surface)" stroke={p.actual !== null ? 'var(--color-accent2)' : 'var(--color-accent)'} strokeWidth="2" />
                  ))}
                </svg>
              </div>
            )}
            {tab === 2 && (
              <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
                <div>
                  <p className="font-mono text-xs text-faint">
                    {rec.id} · {fmtDate(rec.date)}
                  </p>
                  <h3 className="display mt-2 text-2xl text-ink">{rec.name}</h3>
                  <p className="mt-1 text-sm text-soft">
                    {rec.category} · {rec.location} · {w.entity.ownerLabel}: {rec.owner}
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {w.metrics.map((m) => (
                      <div key={m.key} className={cn('rounded-xl border px-3 py-3 hairline', isFlagged(m, rec.metrics[m.key]!) && 'border-accent2/50 bg-accent3/40')}>
                        <p className="text-[0.7rem] text-faint">{m.label}</p>
                        <p className="display mt-1 text-xl text-ink">
                          {rec.metrics[m.key]}
                          {m.unit}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-mint/70 p-5">
                  <p className="text-sm font-medium text-accent">{w.findings.label}</p>
                  <p className="display mt-3 text-xl text-ink">{rec.finding.type}</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${rec.finding.confidence * 100}%` }} />
                  </div>
                  <p className="mt-1 font-mono text-xs text-soft">{Math.round(rec.finding.confidence * 100)}% confidence</p>
                  <p className="mt-4 text-sm leading-relaxed text-soft">{rec.finding.evidence}</p>
                  <p className="mt-4 text-xs text-faint">A person confirms, edits or rejects this before it is used.</p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-md text-sm text-soft">Everything above runs on demo data in your browser. The live workspace lets you click through all of it.</p>
          <ButtonLink to="/workspace" variant="secondary" arrow>
            Open the live workspace
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}

/* ---------- AWS ---------- */
export function AwsFlow() {
  const active = useTicker(b.aws.flow.length, 1100)
  return (
    <div className="rounded-card border bg-surface p-6 hairline sm:p-8">
      <p className="mb-6 text-sm text-faint">How a document moves through {b.name}</p>
      <div className="flex flex-wrap items-center gap-y-4">
        {b.aws.flow.map((f, i) => (
          <div key={f} className="flex items-center">
            <span
              className={cn(
                'rounded-full border px-3.5 py-2 text-sm transition-all duration-500',
                i === active ? 'border-accent bg-accent text-on-accent' : i < active ? 'border-accent/30 bg-mint/60 text-ink' : 'bg-canvas text-soft hairline',
              )}
            >
              {f}
            </span>
            {i < b.aws.flow.length - 1 && (
              <span className="relative mx-2 h-px w-7 overflow-hidden bg-ink/12 sm:w-9">
                <span className={cn('absolute inset-y-0 left-0 w-full origin-left bg-accent2 transition-transform duration-700', i < active ? 'scale-x-100' : 'scale-x-0')} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Aws({ compact }: { compact?: boolean }) {
  return (
    <Section id="aws" eyebrow="Under the hood" title={`Built on *AWS*, one service per job.`} intro={b.aws.intro}>
      <div className="reveal mb-12">
        <AwsFlow />
      </div>
      <div className="divide-y divide-hairline border-y hairline">
        {b.aws.services.map((s, i) => (
          <div key={s.name} className="reveal group grid gap-3 py-7 transition-colors sm:grid-cols-[2.5rem_1fr_1.6fr] sm:gap-8" style={d(i * 70)}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
              <Icon name={s.icon} className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-ink">{s.name}</h3>
              <p className="mt-1 text-sm text-accent2">{s.role}</p>
            </div>
            <p className="leading-relaxed text-soft">{s.detail}</p>
          </div>
        ))}
      </div>
      {!compact && (
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {b.aws.principles.map((p, i) => (
            <div key={p.title} className="reveal" style={d(i * 90)}>
              <p className="font-semibold text-ink">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-soft">{p.body}</p>
            </div>
          ))}
        </div>
      )}
      {compact && (
        <div className="reveal mt-10">
          <Link to="/technology" className="link inline-flex items-center gap-1.5 text-sm font-medium">
            See the full architecture <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </Section>
  )
}

/* ---------- Customers ---------- */
export function Customers() {
  return (
    <Section id="customers" eyebrow="Who it is for" title={b.copy.customersTitle}>
      <div className={cn('grid gap-5', b.customers.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2')}>
        {b.customers.map((c, i) => (
          <article
            key={c.id}
            className={cn('reveal lift group flex flex-col rounded-card p-8', i === 1 ? 'bg-mint/70' : i === 2 ? 'bg-accent3/50' : 'border bg-surface hairline')}
            style={d(i * 110)}
          >
            <Icon name={c.icon} className="h-6 w-6 text-accent" />
            <h3 className="display mt-10 text-2xl text-ink">{c.title}</h3>
            <p className="mt-4 leading-relaxed text-soft">{c.pain}</p>
            <p className="mt-4 font-medium leading-relaxed text-ink">{c.outcome}</p>
            <ul className="mt-6 space-y-2 border-t pt-6 hairline">
              {c.bullets.map((x) => (
                <li key={x} className="flex gap-2.5 text-sm text-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent2" />
                  {x}
                </li>
              ))}
            </ul>
            <Link to={`/use-cases#${c.id}`} className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-ink">
              Read more
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  )
}

/* ---------- Safeguards: a dark teal band ---------- */
export function Safeguards() {
  return (
    <section id="safeguards" className="on-dark relative scroll-mt-24 overflow-hidden bg-accent py-24 text-on-accent sm:py-32">
      <div className="ruled pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <p className="mb-6 inline-flex items-center gap-2.5 text-sm font-medium text-on-accent/70">
              <span className="h-0.5 w-[18px] rounded bg-accent2" /> Responsible by design
            </p>
            <h2 className="display text-[2.15rem] sm:text-5xl">
              <Headline text="The AI drafts. *People decide.*" />
            </h2>
            {b.sectorNote && <p className="mt-8 max-w-md text-sm leading-relaxed text-on-accent/60">{b.sectorNote}</p>}
          </div>
          <ul>
            {b.safeguards.map((s, i) => (
              <li key={s.title} className="reveal grid grid-cols-[2.75rem_1fr] gap-5 border-t border-on-accent/15 py-8 last:border-b" style={d(i * 90)}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-on-accent/10 text-accent3">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-on-accent/70">{s.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

/* ---------- MVP ---------- */
export function Mvp() {
  const m = b.mvp
  return (
    <Section id="mvp" eyebrow="Where we start" title={m.heading} intro={m.body}>
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div className="reveal rounded-card bg-mint/70 p-8 sm:p-10">
          <p className="mb-6 text-sm font-medium text-accent">Included in the pilot</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {m.includes.map((x) => (
              <li key={x} className="flex gap-2.5 text-ink">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-card border p-8 hairline sm:p-10" style={d(120)}>
          <p className="mb-6 text-sm font-medium text-faint">After the pilot</p>
          <ul className="space-y-3">
            {m.later.map((x) => (
              <li key={x} className="flex gap-2.5 text-soft">
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent2" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

/* ---------- Pricing ---------- */
export function PricingTable() {
  const [annual, setAnnual] = useState(true)
  return (
    <div>
      <div className="reveal mb-12 flex flex-col items-center gap-3">
        <div className="inline-flex rounded-full border bg-surface p-1 hairline">
          {(['Monthly', 'Annual'] as const).map((k) => (
            <button
              key={k}
              onClick={() => setAnnual(k === 'Annual')}
              className={cn('rounded-full px-5 py-2 text-sm font-medium transition', (k === 'Annual') === annual ? 'bg-ink text-canvas' : 'text-soft hover:text-ink')}
            >
              {k}
            </button>
          ))}
        </div>
        <p className="text-xs text-faint">Annual billing includes two months free · {b.pricing.model}</p>
      </div>
      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {b.pricing.tiers.map((t, i) => {
          const price = t.monthly === null ? null : annual ? Math.round((t.monthly * 10) / 12) : t.monthly
          const hi = !!t.highlight
          return (
            <div
              key={t.name}
              className={cn('reveal relative flex flex-col rounded-card p-8 sm:p-9', hi ? 'on-dark bg-accent text-on-accent' : 'border bg-surface hairline')}
              style={d(i * 100)}
            >
              <div className="flex items-center justify-between">
                <h3 className={cn('text-lg font-semibold', hi ? '' : 'text-ink')}>{t.name}</h3>
                {hi && <span className="rounded-full bg-accent2 px-3 py-1 text-xs font-medium text-ink">Most teams pick this</span>}
              </div>
              <p className={cn('mt-1 text-sm', hi ? 'text-on-accent/70' : 'text-soft')}>{t.blurb}</p>
              <p className="mt-8 flex items-baseline gap-1.5">
                {price === null ? (
                  <span className="display text-5xl">Custom</span>
                ) : (
                  <>
                    <span key={`${t.name}-${annual}`} className="display animate-fade-up text-5xl">
                      ${price.toLocaleString()}
                    </span>
                    <span className={cn('text-sm', hi ? 'text-on-accent/60' : 'text-faint')}>{b.pricing.unit}</span>
                  </>
                )}
              </p>
              <ul className={cn('mt-8 flex-1 space-y-3 border-t pt-8', hi ? 'border-on-accent/15' : 'hairline')}>
                {t.features.map((f) => (
                  <li key={f} className={cn('flex gap-2.5 text-sm', hi ? 'text-on-accent/85' : 'text-soft')}>
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent2" />
                    {f}
                  </li>
                ))}
              </ul>
              <ButtonLink
                to={`/contact?type=${t.monthly === null ? 'contact' : 'demo'}&plan=${encodeURIComponent(t.name)}`}
                variant={hi ? 'light' : 'secondary'}
                className="mt-10 w-full"
                arrow
              >
                {t.cta ?? 'Start a pilot'}
              </ButtonLink>
            </div>
          )
        })}
      </div>
      <p className="reveal mx-auto mt-8 max-w-2xl text-center text-sm text-faint">{b.pricing.note}</p>
    </div>
  )
}

export function Pricing() {
  return (
    <Section id="pricing" eyebrow="Pricing" title={b.copy.pricingTitle} align="center">
      <PricingTable />
    </Section>
  )
}

/* ---------- Team ---------- */
type Person = (typeof b.founders)[number]

function Founder({ p, i }: { p: Person; i: number }) {
  return (
    <article className="reveal flex flex-col" style={d(i * 120)}>
      <div className={cn('relative grid aspect-[5/4] place-items-center overflow-hidden rounded-card', i === 0 ? 'bg-mint' : 'bg-accent3/60')}>
        <span className="display text-[7rem] leading-none text-ink/10 sm:text-[9rem]" aria-hidden>
          {p.name
            .split(' ')
            .map((w) => w[0])
            .join('')}
        </span>
        <Avatar name={p.name} className="absolute bottom-6 left-6 h-16 w-16 text-xl" />
        <span className="absolute right-6 top-6 rounded-full bg-surface/80 px-3 py-1 text-xs text-soft backdrop-blur">{p.location}, Nigeria</span>
      </div>
      <p className="mt-6 text-sm text-accent2">{p.role}</p>
      <h3 className="display mt-1 text-3xl text-ink">{p.name}</h3>
      <p className="mt-4 leading-relaxed text-soft">{p.bio}</p>
      {p.quote && <blockquote className="mt-5 border-l-2 border-accent2 pl-4 text-ink">“{p.quote}”</blockquote>}
      <ul className="mt-6 flex flex-wrap gap-1.5">
        {p.focus.map((f) => (
          <li key={f} className="chip text-soft">
            {f}
          </li>
        ))}
      </ul>
    </article>
  )
}

export function Team({ heading = true }: { heading?: boolean }) {
  const [lead, co, ...rest] = b.founders
  const content = (
    <>
      <div className="grid gap-14 md:grid-cols-2 md:gap-10">
        <Founder p={lead!} i={0} />
        <Founder p={co!} i={1} />
      </div>
      {rest.length > 0 && (
        <div className="mt-16 grid gap-x-10 md:grid-cols-2">
          {rest.map((p, i) => (
            <div key={p.name} className="reveal flex gap-5 border-t py-7 hairline" style={d(i * 90)}>
              <Avatar name={p.name} className="h-12 w-12 text-base" />
              <div>
                <p className="font-semibold text-ink">{p.name}</p>
                <p className="text-sm text-faint">
                  {p.role} · {p.location}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-soft">{p.bio}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
  if (!heading) return content
  return (
    <Section
      id="team"
      eyebrow="The team"
      title="Founded in Nigeria by people who have *done the work*."
      intro={`${founderNames(true)} started ${b.name} after seeing the problem first-hand.`}
    >
      {content}
    </Section>
  )
}

/** "A, B and C" for everyone whose role names them as a founder, optionally with roles. */
export function founderNames(withRoles = false) {
  const names = b.founders.filter((p) => /founder/i.test(p.role)).map((p) => (withRoles ? `${p.name} (${p.role})` : p.name))
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0] ?? ''
}

/* ---------- Roadmap ---------- */
export function Roadmap() {
  return (
    <Section id="roadmap" eyebrow="Roadmap" title="Where we are, and *where we are going*.">
      <div className="grid gap-5 md:grid-cols-3">
        {b.roadmap.map((r, i) => (
          <div
            key={r.phase}
            className={cn('reveal relative rounded-card p-8', i === 0 ? 'on-dark bg-accent text-on-accent' : i === 1 ? 'bg-mint/70' : 'border hairline')}
            style={d(i * 120)}
          >
            <div className="mb-8 flex items-center gap-3">
              <span className={cn('h-2.5 w-2.5 rounded-full', i === 0 ? 'animate-pulse-ring bg-accent2' : i === 1 ? 'bg-accent' : 'bg-ink/20')} />
              <span className={cn('text-sm', i === 0 ? 'text-on-accent/70' : 'text-faint')}>{r.phase}</span>
            </div>
            <h3 className={cn('display text-3xl', i === 0 ? '' : 'text-ink')}>{r.title}</h3>
            <ul className="mt-6 space-y-2.5">
              {r.items.map((x) => (
                <li key={x} className={cn('flex gap-2.5 text-sm', i === 0 ? 'text-on-accent/80' : 'text-soft')}>
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent2" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-5">FAQ</p>
            <h2 className="display text-[2.15rem] text-ink sm:text-5xl">
              <Headline text="Questions we *hear often*." />
            </h2>
            <p className="mt-6 max-w-sm text-soft">
              Something else on your mind? Write to{' '}
              <a href={`mailto:${b.email}`} className="link">
                {b.email}
              </a>
              .
            </p>
          </div>
          <div className="border-b hairline">
            {b.faq.map((f, i) => (
              <div key={f.q} className="reveal border-t hairline" style={d(i * 60)}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
                  <span className="text-lg font-medium tracking-tight text-ink">{f.q}</span>
                  <span
                    className={cn(
                      'grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 hairline',
                      open === i ? 'rotate-45 border-accent2 bg-accent2 text-ink' : 'text-soft',
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div className={cn('grid transition-[grid-template-rows,opacity] duration-500', open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 leading-relaxed text-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------- CTA ---------- */
export function Cta() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="reveal reveal-zoom relative overflow-hidden rounded-card bg-accent3/60 px-8 py-16 sm:px-16 sm:py-20">
        <svg className="draw pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-accent2 opacity-80 sm:h-96 sm:w-96" viewBox="0 0 200 200" fill="none" aria-hidden>
          <circle cx="80" cy="100" r="60" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="120" cy="100" r="60" stroke="var(--color-accent)" strokeWidth="1.5" />
        </svg>
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="display max-w-2xl text-4xl text-ink sm:text-[3.4rem]">
              <Headline text={b.copy.ctaTitle} />
            </h2>
            <p className="mt-6 max-w-lg text-lg text-soft">{b.copy.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink to="/contact?type=demo" size="lg" arrow>
              {b.hero.primary}
            </ButtonLink>
            <ButtonLink to="/workspace" size="lg" variant="secondary">
              Try the workspace
            </ButtonLink>
          </div>
        </div>
      </div>
    </Container>
  )
}

/* ---------- Page header for inner pages ---------- */
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div className="ruled pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <Container>
        <p className="eyebrow animate-fade-up mb-6">{eyebrow}</p>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <h1 className="display text-[2.6rem] text-ink sm:text-6xl lg:text-[4.2rem]">
            <Headline text={title} split />
          </h1>
          {intro && <p className="animate-fade-up text-lg leading-relaxed text-soft [animation-delay:380ms]">{intro}</p>}
        </div>
      </Container>
    </section>
  )
}
