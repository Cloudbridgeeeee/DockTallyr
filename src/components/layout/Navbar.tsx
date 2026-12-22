import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { business } from '../../config/business'
import { cn } from '../../lib/cn'
import { useScrollProgress } from '../../lib/motion'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { LOOK } from '../../lib/look'

export const NAV = [
  { label: 'Product', to: '/product' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Use cases', to: '/use-cases' },
  { label: 'Technology', to: '/technology' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Team', to: '/about' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progress = useScrollProgress()
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const overScene = LOOK === 'scenic' && pathname === '/' && !scrolled && !open
  const linkCls = (isActive: boolean) =>
    cn(
      'group relative px-3 py-2 text-[0.9rem] transition-colors',
      LOOK === 'graphic' && 'font-mono text-[0.78rem] uppercase tracking-[0.12em]',
      overScene ? (isActive ? 'text-on-accent' : 'text-on-accent/70 hover:text-on-accent') : isActive ? 'text-ink' : 'text-soft hover:text-ink',
    )
  const links = (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
      {NAV.map((n) => (
        <NavLink key={n.to} to={n.to} className={({ isActive }) => linkCls(isActive)}>
          {({ isActive }) => (
            <>
              {n.label}
              <span className={cn('absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-accent2 transition-transform duration-500 ease-out', isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100')} />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
  const actions = (
    <div className="hidden items-center gap-1 lg:flex">
      <ButtonLink to="/workspace" variant="ghost" size="sm" className={overScene ? '!text-on-accent/80 hover:!text-on-accent' : undefined}>
        Try the workspace
      </ButtonLink>
      <ButtonLink to="/contact?type=demo" size="sm" arrow variant={overScene ? 'light' : 'primary'}>
        Book a demo
      </ButtonLink>
    </div>
  )
  const burger = (
    <button
      className={cn('relative z-10 grid h-10 w-10 place-items-center rounded-full border transition lg:hidden', open ? 'border-on-accent/30 text-on-accent' : overScene ? 'border-on-accent/30 text-on-accent' : 'hairline text-ink')}
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      aria-label={open ? 'Close menu' : 'Open menu'}
    >
      {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </button>
  )
  const logo = (
    <Link to="/" className="group relative z-10" aria-label={`${business.name} home`}>
      <Logo light={open || overScene} />
    </Link>
  )
  const bar = <div className="h-[2px] origin-left bg-accent2 transition-opacity" style={{ transform: `scaleX(${progress})`, opacity: scrolled && !open ? 1 : 0 }} />

  let desktop: React.ReactNode
  if (LOOK === 'immersive' || LOOK === 'bento') {
    // A floating capsule that tightens as you scroll.
    desktop = (
      <div className={cn('mx-auto px-3 transition-[padding] duration-500 sm:px-5', scrolled ? 'pt-3' : 'pt-5')}>
        <div
          className={cn(
            'mx-auto flex items-center justify-between gap-6 rounded-full border px-4 transition-all duration-500 sm:px-5',
            LOOK === 'immersive' ? 'glass-nav' : 'bg-surface/85 backdrop-blur-xl',
            scrolled ? 'h-14 max-w-[1080px] hairline' : 'h-16 max-w-[1240px] border-transparent',
            open && 'border-transparent bg-transparent backdrop-blur-none',
          )}
        >
          {logo}
          {links}
          {actions}
          {burger}
        </div>
      </div>
    )
  } else if (LOOK === 'editorial') {
    // A masthead: wordmark centred, sections listed below a rule; it folds into one line on scroll.
    desktop = (
      <div className={cn('border-b transition-[background-color,border-color] duration-500', scrolled && !open ? 'hairline bg-canvas/90 backdrop-blur-xl' : 'border-transparent bg-canvas/0')}>
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className={cn('grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500', scrolled ? 'h-16' : 'h-20')}>
            <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint lg:block">{business.domain}</span>
            <div className="col-start-1 justify-self-start lg:col-start-2 lg:justify-self-center">{logo}</div>
            <div className="flex justify-end">
              {actions}
              {burger}
            </div>
          </div>
          <div className={cn('hidden justify-center overflow-hidden border-t transition-all duration-500 lg:flex hairline', scrolled ? 'h-0 border-transparent opacity-0' : 'h-12 opacity-100')}>
            {links}
          </div>
        </div>
        {bar}
      </div>
    )
  } else {
    desktop = (
      <div
        className={cn(
          'transition-[background-color,border-color,backdrop-filter] duration-500',
          LOOK === 'graphic' ? 'border-b-2' : 'border-b',
          scrolled && !open ? (LOOK === 'graphic' ? 'border-ink bg-canvas' : 'hairline bg-canvas/80 backdrop-blur-xl') : 'border-transparent',
        )}
      >
        <div className={cn('mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 transition-[height] duration-500 sm:px-8', scrolled ? 'h-16' : 'h-20')}>
          {logo}
          {links}
          {actions}
          {burger}
        </div>
        {bar}
      </div>
    )
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {desktop}

      <div
        className={cn(
          'fixed inset-0 -z-10 flex flex-col bg-accent px-5 pb-8 pt-28 text-on-accent transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-8 lg:hidden',
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]',
        )}
        aria-hidden={!open}
      >
        <nav className="grid gap-1" aria-label="Mobile">
          {[...NAV, { label: 'Security', to: '/security' }, { label: 'Contact', to: '/contact' }].map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              tabIndex={open ? 0 : -1}
              className={cn('flex items-center justify-between border-b border-on-accent/15 py-3.5 text-2xl font-medium tracking-tight transition duration-500', open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0')}
              style={{ transitionDelay: open ? `${120 + i * 40}ms` : '0ms' }}
            >
              {n.label}
              <ArrowUpRight className="h-5 w-5 opacity-50" />
            </Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-3">
          <ButtonLink to="/contact?type=demo" variant="light" size="lg" arrow className="w-full justify-between">
            Book a demo
          </ButtonLink>
          <Link to="/workspace" tabIndex={open ? 0 : -1} className="text-center text-sm text-on-accent/70 underline underline-offset-4">
            Or try the workspace first
          </Link>
        </div>
      </div>
    </header>
  )
}
