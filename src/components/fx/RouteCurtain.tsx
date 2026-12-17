import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from '../../lib/motion'

/** On every navigation after the first, a teal panel rises over the page and lifts away. */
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
  return <div key={run} className="curtain" aria-hidden />
}
