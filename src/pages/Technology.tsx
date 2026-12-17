import { business } from '../config/business'
import { Aws, Cta, PageHeader, Workflow } from '../components/marketing/Sections'
import { Section } from '../components/ui/Section'
import { Icon } from '../lib/icons'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function Technology() {
  useDocumentMeta('Technology & AWS', `How ${business.name} uses ${business.aws.services.map((s) => s.name).join(', ')}.`)
  const svc = business.aws.services
  return (
    <>
      <PageHeader eyebrow="Technology" title={`How ${business.name} uses *AWS*.`} intro={business.aws.intro} />
      <Section tight>
        <div className="reveal reveal-zoom relative overflow-hidden rounded-card border bg-surface p-6 hairline sm:p-10">
          <p className="mb-8 text-sm text-faint">Reference architecture</p>
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1.4fr_auto_1fr]">
            <div className="rounded-card border border-dashed p-5 text-center hairline">
              <Icon name="users" className="mx-auto h-7 w-7 text-accent" />
              <p className="mt-2 font-semibold text-ink">Your team</p>
              <p className="text-xs text-soft">{business.customers[0]!.title}</p>
            </div>
            <div className="hidden h-px w-12 bg-accent lg:block" />
            <div className="rounded-card bg-mint/70 p-5">
              <p className="mb-4 text-center text-xs font-medium text-accent">AWS · your region</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {svc.map((s, i) => (
                  <div key={s.name} className="reveal rounded-xl border bg-surface p-3 text-center hairline" style={{ ['--d' as string]: `${i * 120}ms` }}>
                    <Icon name={s.icon} className="mx-auto h-6 w-6 text-accent" />
                    <p className="mt-2 text-xs font-semibold leading-tight text-ink">{s.name.replace(/^(Amazon|AWS) /, '')}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden h-px w-12 bg-accent2 lg:block" />
            <div className="rounded-card border border-dashed p-5 text-center hairline">
              <Icon name="check" className="mx-auto h-7 w-7 text-good" />
              <p className="mt-2 font-semibold text-ink">Reviewed output</p>
              <p className="text-xs text-soft">{business.workspace.report.title}</p>
            </div>
          </div>
        </div>
      </Section>
      <Aws />
      <Workflow />
      <Cta />
    </>
  )
}
