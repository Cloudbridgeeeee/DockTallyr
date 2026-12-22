import { business } from '../config/business'
import type { HomeSection } from '../config/types'
import { Hero } from '../components/marketing/Hero'
import { Aws, Cta, Customers, Faq, Features, Mvp, Pricing, Problem, Roadmap, Safeguards, Showcase, Solution, Team, Workflow } from '../components/marketing/Sections'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { ORDER } from '../lib/look'
import { Interlude } from '../components/marketing/Interlude'

const SECTIONS: Record<HomeSection, () => React.ReactNode> = {
  problem: Problem,
  solution: Solution,
  features: () => <Features />,
  workflow: Workflow,
  visual: Showcase,
  aws: () => <Aws compact />,
  safeguards: Safeguards,
  customers: Customers,
  mvp: Mvp,
  pricing: Pricing,
  roadmap: Roadmap,
  team: () => <Team />,
  faq: Faq,
}

export default function Home() {
  useDocumentMeta('', business.description)
  return (
    <>
      <Hero />
      {ORDER.map((k, i) => {
        const S = SECTIONS[k]
        return (
          <div key={k} className="contents">
            <S />
            {i === 2 && <Interlude />}
          </div>
        )
      })}
      <Cta />
    </>
  )
}
