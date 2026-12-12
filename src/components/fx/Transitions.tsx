import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { business } from '../../config/business'
import { prefersReducedMotion } from '../../lib/motion'
import { Logo } from '../ui/Logo'

const KEY = `${business.slug}:intro`

/**
 * First-visit intro: the logo draws in while a counter runs to 100, then the panel
 * lifts away. Shown once per browser session and skipped for reduced motion.
 */
export function Preloader() {
  const [phase, setPhase] = useState<'run' | 'leave' | 'done'>(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return 'done'
    try {
      return sessionStorage.getItem(KEY) ? 'done' : 'run'
    } catch {
      return 'done'
    }
  })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (phase !== 'run') return
    document.documentElement.classList.add('is-loading')
    const start = performance.now()
    const ms = 1150
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms)
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setPhase('leave')
        try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ }
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase])

  useEffect(() => {
    if (phase !== 'leave') return
    document.documentElement.classList.remove('is-loading')
    const t = window.setTimeout(() => setPhase('done'), 900)
    return () => window.clearTimeout(t)
  }, [phase])

  if (phase === 'done') return null
  return (
    <div className="preloader" data-leave={phase === 'leave' ? '' : undefined} aria-hidden>
      <div className="preloader-inner">
        <div className="preloader-logo"><Logo /></div>
        <div className="mt-8 h-px w-56 overflow-hidden bg-ink/10">
          <div className="h-full bg-gradient-to-r from-accent via-accent2 to-accent3" style={{ width: `${n}%` }} />
        </div>
        <div className="mt-3 flex w-56 justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-faint">
          <span>{business.industries[0]}</span>
          <span className="tabular-nums text-ink">{String(n).padStart(3, '0')}</span>
        </div>
      </div>
    </div>
  )
}

/**
 * Route-change curtain. On every navigation after the first, a panel in the brand colours
 * sweeps across the viewport while the new page rises in underneath it. The style comes
 * from the theme: a vertical curtain, a diagonal wipe or three staggered shutters.
 */
export function RouteCurtain() {
  const { pathname } = useLocation()
  const first = useRef(true)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (prefersReducedMotion()) return
    setRun((r) => r + 1)
  }, [pathname])

  if (!run) return null
  const kind = business.theme.transition
  return (
    <div key={run} className={`curtain curtain-${kind}`} aria-hidden>
      {kind === 'shutter' ? (
        <>
          <span style={{ animationDelay: '0ms' }} />
          <span style={{ animationDelay: '70ms' }} />
          <span style={{ animationDelay: '140ms' }} />
        </>
      ) : (
        <span />
      )}
    </div>
  )
}
