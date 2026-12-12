import { useEffect, useRef, useState } from 'react'
import { business } from '../../config/business'
import { prefersReducedMotion } from '../../lib/motion'

const INTERACTIVE = 'a, button, [role="button"], summary, label, select, [data-cursor]'
const TEXT = 'input, textarea, [contenteditable="true"]'

/**
 * A two-part cursor: a precise dot that tracks the pointer exactly and a ring that follows
 * with easing. The ring grows over links and buttons, shows a label for `data-cursor="…"`
 * elements, squeezes on press and hides over text fields. Disabled on touch devices and for
 * reduced motion, where the native cursor is kept.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const style = business.theme.cursor

  useEffect(() => {
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
    if (!fine || prefersReducedMotion()) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')
    return () => document.documentElement.classList.remove('has-cursor')
  }, [])

  useEffect(() => {
    if (!enabled) return
    const d = dot.current!
    const r = ring.current!
    let x = -100, y = -100, rx = -100, ry = -100, scale = 1, target = 1, raf = 0
    let visible = false

    const loop = () => {
      rx += (x - rx) * 0.17
      ry += (y - ry) * 0.17
      scale += (target - scale) * 0.18
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      if (!visible) {
        visible = true
        rx = x
        ry = y
        document.documentElement.classList.add('cursor-on')
      }
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null
      if (!t?.closest) return
      if (t.closest(TEXT)) {
        r.dataset.state = 'text'
        setLabel('')
        return
      }
      const hit = t.closest(INTERACTIVE) as HTMLElement | null
      const text = hit?.dataset.cursor ?? ''
      setLabel(text)
      r.dataset.state = hit ? (text ? 'label' : 'hover') : ''
    }
    const down = () => { target = 0.82; r.dataset.press = '' }
    const up = () => { target = 1; delete r.dataset.press; over({ target: document.elementFromPoint(x, y) } as unknown as PointerEvent) }
    const leave = () => { visible = false; document.documentElement.classList.remove('cursor-on') }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={ring} className={`cursor-ring cursor-${style}`} aria-hidden>
        <span className="cursor-label">{label}</span>
      </div>
      <div ref={dot} className={`cursor-dot cursor-${style}`} aria-hidden />
    </>
  )
}
