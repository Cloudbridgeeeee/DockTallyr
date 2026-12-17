import { business } from '../config/business'
import { Cta, Features, PageHeader, Showcase } from '../components/marketing/Sections'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function Product() {
  useDocumentMeta('Product', `${business.name} features: ${business.features.map((f) => f.title).join(', ')}.`)
  return (
    <>
      <PageHeader eyebrow="Product" title={business.copy.productTitle} intro={business.copy.productIntro} />
      <Features full />
      <Showcase />
      <Cta />
    </>
  )
}
