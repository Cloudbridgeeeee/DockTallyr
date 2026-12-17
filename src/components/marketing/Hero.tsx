import { Check } from 'lucide-react'
import { business } from '../../config/business'
import { ButtonLink } from '../ui/Button'
import { Headline } from '../ui/Headline'
import { Container } from '../ui/Section'
import { HeroVisual } from '../visuals/HeroVisual'

const h = business.hero

export function Hero() {
  const [ceo, cto] = business.founders
  return (
    <section className="relative overflow-hidden pb-6 pt-32 sm:pb-8 sm:pt-40">
      <div className="ruled pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <p className="eyebrow animate-fade-up mb-7">{h.eyebrow}</p>
            <h1 className="display text-[2.7rem] text-ink sm:text-6xl lg:text-[4.6rem]">
              <Headline text={h.headline} split />
            </h1>
            <p className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-soft [animation-delay:420ms]">{h.sub}</p>
            <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-3 [animation-delay:520ms]">
              <ButtonLink to="/contact?type=demo" size="lg" arrow>
                {h.primary}
              </ButtonLink>
              <ButtonLink to="/workspace" size="lg" variant="secondary">
                {h.secondary}
              </ButtonLink>
            </div>
            <ul className="animate-fade-up mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-soft [animation-delay:620ms]">
              {h.chips.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent2" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div data-speed="-0.06" className="relative">
            <HeroVisual className="animate-scale-in [animation-delay:350ms]" />
          </div>
        </div>
        <p className="animate-fade-up mt-20 border-t pt-6 text-sm text-faint hairline [animation-delay:760ms]">
          Built in Nigeria by {ceo!.name} ({ceo!.role}) and {cto!.name} ({cto!.role}).
        </p>
      </Container>
    </section>
  )
}
