import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business } from '../../config/business'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Section'

const cols = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', to: '/product' },
      { label: 'How it works', to: '/how-it-works' },
      { label: 'Workspace demo', to: '/workspace' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
  {
    heading: 'Who it is for',
    links: business.customers.map((c) => ({ label: c.title, to: `/use-cases#${c.id}` })),
  },
  {
    heading: 'Company',
    links: [
      { label: 'About and team', to: '/about' },
      { label: 'Technology', to: '/technology' },
      { label: 'Security', to: '/security' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export function Footer() {
  const [f, c] = business.founders
  return (
    <footer className="on-dark relative overflow-hidden bg-deep text-on-accent">
      <Container className="relative pt-20">
        <div className="grid gap-14 border-b border-on-accent/12 pb-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="display max-w-xl text-4xl sm:text-5xl">{business.copy.footerTitle}</h2>
            <p className="mt-5 max-w-md text-on-accent/70">{business.copy.footerBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/contact?type=demo" variant="light" size="lg" arrow>
                Book a demo
              </ButtonLink>
              <a href={`mailto:${business.email}`} className="inline-flex h-[3.25rem] items-center gap-2 rounded-full border border-on-accent/20 px-6 text-sm transition hover:border-on-accent/50">
                {business.email}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((col) => (
              <div key={col.heading}>
                <p className="mb-4 text-sm text-on-accent/50">{col.heading}</p>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="group inline-flex items-center gap-1 text-sm text-on-accent/85 transition hover:text-on-accent">
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-60" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6 py-10 text-sm text-on-accent/60 lg:grid-cols-[1.2fr_1fr]">
          <p>
            Founded in {f!.location} by {f!.name}, {f!.role}, and {c!.name}, {c!.role}.
          </p>
          {business.sectorNote && <p className="text-xs leading-relaxed text-on-accent/45">{business.sectorNote}</p>}
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-on-accent/12 py-6 text-xs text-on-accent/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          <p className="flex gap-5">
            <Link to="/privacy" className="hover:text-on-accent">Privacy</Link>
            <Link to="/terms" className="hover:text-on-accent">Terms</Link>
          </p>
        </div>
      </Container>
      <div className="pointer-events-none select-none overflow-hidden leading-[0.8]" aria-hidden>
        <p className="translate-y-[18%] text-center font-semibold tracking-[-0.06em] text-on-accent/[0.06]" style={{ fontSize: `${Math.min(13.4, 150 / business.name.length).toFixed(2)}vw` }}>{business.name}</p>
      </div>
    </footer>
  )
}
