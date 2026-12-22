import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LOOK } from '../../lib/look'
import { prefersReducedMotion } from '../../lib/motion'

/** On every navigation after the first, the look's own transition covers the page and lifts away. */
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
  const cells = LOOK === 'bento' ? 24 : LOOK === 'graphic' ? 5 : 0
  return (
    <div key={run} className="curtain" aria-hidden>
      {Array.from({ length: cells }, (_, k) => (
        <i key={k} style={{ ['--k' as string]: LOOK === 'bento' ? (k % 6) + Math.floor(k / 6) * 2 : k }} />
      ))}
    </div>
  )
}
