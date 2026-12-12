import { useEffect } from 'react'
import { prefersReducedMotion } from './motion'

/**
 * Page-wide pointer and scroll effects, driven by class names so any component can opt in:
 *
 * - `.magnetic`  — pulled toward the pointer while hovered, springs back on leave
 * - `.tilt`      — 3D tilt toward the pointer (sets --rx / --ry, plus --mx / --my for glare)
 * - `[data-speed]` — scroll parallax; positive values drift up, negative drift down
 * - `--px / --py` on <html> — normalised pointer position (-1…1) for ambient layers
 */
export function useFx() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
    const root = document.documentElement
    let raf = 0
    let px = 0, py = 0

    const frame = () => {
      raf = 0
      root.style.setProperty('--px', px.toFixed(3))
      root.style.setProperty('--py', py.toFixed(3))
      const vh = window.innerHeight
      document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) return
        const speed = Number(el.dataset.speed) || 0
        const mid = r.top + r.height / 2 - vh / 2
        el.style.setProperty('--para', `${(-mid * speed).toFixed(1)}px`)
      })
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(frame) }

    const move = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1
      py = (e.clientY / window.innerHeight) * 2 - 1
      schedule()
      if (!fine) return
      const t = e.target as Element | null
      const mag = t?.closest?.('.magnetic') as HTMLElement | null
      if (mag) {
        const r = mag.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const k = Number(mag.dataset.pull ?? 0.28)
        mag.style.transform = `translate3d(${dx * k}px, ${dy * k}px, 0)`
        mag.dataset.mag = ''
      }
      const tilt = t?.closest?.('.tilt') as HTMLElement | null
      if (tilt) {
        const r = tilt.getBoundingClientRect()
        const nx = (e.clientX - r.left) / r.width - 0.5
        const ny = (e.clientY - r.top) / r.height - 0.5
        const max = Number(tilt.dataset.tilt ?? 7)
        tilt.style.setProperty('--ry', `${(nx * max).toFixed(2)}deg`)
        tilt.style.setProperty('--rx', `${(-ny * max).toFixed(2)}deg`)
        tilt.style.setProperty('--gx', `${((nx + 0.5) * 100).toFixed(1)}%`)
        tilt.style.setProperty('--gy', `${((ny + 0.5) * 100).toFixed(1)}%`)
        tilt.dataset.tilting = ''
      }
    }
    const out = (e: PointerEvent) => {
      const t = e.target as Element | null
      const rel = e.relatedTarget as Element | null
      const mag = t?.closest?.('.magnetic') as HTMLElement | null
      if (mag && !mag.contains(rel)) {
        mag.style.transform = ''
        delete mag.dataset.mag
      }
      const tilt = t?.closest?.('.tilt') as HTMLElement | null
      if (tilt && !tilt.contains(rel)) {
        tilt.style.setProperty('--rx', '0deg')
        tilt.style.setProperty('--ry', '0deg')
        delete tilt.dataset.tilting
      }
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', out, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', out)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
}
