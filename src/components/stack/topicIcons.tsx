import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  BookOpen,
  Cable,
  CircleDollarSign,
  Database,
  Gauge,
  Puzzle,
  Route,
  Shield,
  Zap,
} from 'lucide-react'

const topicIconById: Record<string, LucideIcon> = {
  'hft-mev': Zap,
  streamfirst: Gauge,
  landfirst: Route,
  tradefirst: Cable,
  indexfirst: Database,
  benchmarks: BarChart3,
  sla: Shield,
  plugins: Puzzle,
  'pricing-value': CircleDollarSign,
  'pricing-table': CircleDollarSign,
}

export function TopicIcon({ topicId }: { topicId: string }) {
  const Icon = topicIconById[topicId] ?? BookOpen
  return (
    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-cyan-600/15 bg-cyan-50 text-cyan-700 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-300 sm:size-14">
      <Icon className="size-6 sm:size-7" aria-hidden />
    </span>
  )
}
