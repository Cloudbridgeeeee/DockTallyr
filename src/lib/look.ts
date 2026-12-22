import { business } from '../config/business'
import type { HomeSection, Look } from '../config/types'

export const LOOK: Look = business.theme.look ?? 'bento'

/** Each look tells the story in its own order, so pages differ in rhythm as well as styling. */
const ORDERS: Record<Look, HomeSection[]> = {
  immersive: ['visual', 'problem', 'features', 'workflow', 'aws', 'solution', 'customers', 'safeguards', 'team', 'pricing', 'mvp', 'roadmap', 'faq'],
  editorial: ['problem', 'solution', 'team', 'features', 'workflow', 'visual', 'customers', 'safeguards', 'aws', 'mvp', 'pricing', 'roadmap', 'faq'],
  bento: ['features', 'visual', 'workflow', 'customers', 'problem', 'solution', 'aws', 'pricing', 'safeguards', 'team', 'mvp', 'roadmap', 'faq'],
  graphic: ['problem', 'features', 'solution', 'workflow', 'customers', 'visual', 'team', 'safeguards', 'pricing', 'aws', 'mvp', 'faq', 'roadmap'],
  scenic: ['workflow', 'problem', 'visual', 'solution', 'features', 'customers', 'aws', 'safeguards', 'mvp', 'team', 'pricing', 'roadmap', 'faq'],
}
export const ORDER = ORDERS[LOOK]
