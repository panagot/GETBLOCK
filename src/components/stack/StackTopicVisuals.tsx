import type { StackTopicGraphic } from '../../data/solanaMissionContent'
import { ArchitectureFlowGraphic } from '../graphics/ArchitectureFlowGraphic'
import { LandFirstPathsGraphic } from '../graphics/LandFirstPathsGraphic'
import { LatencyBenchmarkBars } from '../graphics/LatencyBenchmarkBars'
import { TailDistributionGraphic } from '../graphics/TailDistributionGraphic'

const CAPTIONS: Record<StackTopicGraphic, string> = {
  'latency-bars': 'Latency snapshot (illustrative — re-measure in your region)',
  landfirst: 'LandFirst routing schematic',
  architecture: 'Modular execution pipeline',
  'tail-distribution': 'Illustrative latency spread (dedicated vs shared — example only)',
}

function renderGraphic(id: StackTopicGraphic) {
  switch (id) {
    case 'latency-bars':
      return <LatencyBenchmarkBars />
    case 'landfirst':
      return <LandFirstPathsGraphic />
    case 'architecture':
      return <ArchitectureFlowGraphic />
    case 'tail-distribution':
      return <TailDistributionGraphic />
    default:
      return null
  }
}

export function StackTopicVisuals({ graphics }: { graphics: StackTopicGraphic[] }) {
  if (!graphics.length) return null

  return (
    <div className="space-y-10">
      {graphics.map((id) => (
        <div key={id}>
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {CAPTIONS[id]}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 sm:p-5 dark:border-white/10 dark:bg-slate-900/45">
            {renderGraphic(id)}
          </div>
        </div>
      ))}
    </div>
  )
}
