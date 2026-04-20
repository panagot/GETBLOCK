import { productAngles } from './solanaMissionContent'

/** Short labels for nav / menus */
const MENU_LABEL: Record<string, string> = {
  'hft-mev': 'HFT / MEV',
  streamfirst: 'StreamFirst',
  landfirst: 'LandFirst',
  tradefirst: 'TradeFirst',
  indexfirst: 'IndexFirst',
  benchmarks: 'Benchmarks',
  sla: 'Dedicated SLA',
  plugins: 'Plugins',
  'pricing-value': 'Pricing & value',
}

export type StackTopicNavItem = {
  id: string
  /** React Router path */
  to: string
  label: string
  /** Shown under the title on the stack hub */
  teaser: string
}

export function stackTopicPath(topicId: string): string {
  return `/stack/${topicId}`
}

/** All stack subjects + pricing table (stable order). */
export const stackTopicNavItems: StackTopicNavItem[] = [
  ...productAngles.map((a) => ({
    id: a.id,
    to: stackTopicPath(a.id),
    label: MENU_LABEL[a.id] ?? a.title,
    teaser: a.hubTeaser,
  })),
  {
    id: 'pricing-table',
    to: stackTopicPath('pricing-table'),
    label: 'Pricing table',
    teaser:
      'Line-item SKUs and bundle anchors—copy-friendly for procurement slides and appendixes.',
  },
]

export const stackSectionOrder = stackTopicNavItems.map((x) => x.id)

export const stackTopicIds = new Set(stackSectionOrder)
