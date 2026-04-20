import { GETBLOCK_LINKS } from '../../data/getblockResources'

/**
 * Visual summary of cited RPC latencies (not live telemetry).
 * Frankfurt 6ms vs Amsterdam/London 14–16ms vs global <100ms as relative scale.
 */
export function LatencyBenchmarkBars() {
  const rows = [
    { label: 'Frankfurt (CompareNodes)', ms: 6, note: '#1 Europe' },
    { label: 'Amsterdam / London', ms: 15, note: '14–16ms' },
    { label: 'Global average (27 locations)', ms: 95, note: '<100ms' },
  ] as const
  const maxMs = 100

  return (
    <figure className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-slate-50/80 to-indigo-50/35 p-5 shadow-sm dark:border-white/10 dark:from-slate-900/70 dark:via-slate-950/50 dark:to-cyan-950/20 dark:shadow-none sm:p-6">
      <figcaption className="font-mono text-xs font-semibold uppercase tracking-wide text-blue-800 dark:text-cyan-300">
        Published latency highlights (representative)
      </figcaption>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Bar lengths scaled to a 100ms reference. Frankfurt result cited as verified
        by{' '}
        <a
          href={GETBLOCK_LINKS.compareNodesSolanaMainnet}
          className="font-medium text-blue-700 underline-offset-2 hover:underline dark:text-cyan-300"
          target="_blank"
          rel="noreferrer"
        >
          CompareNodes
        </a>
        . See also{' '}
        <a
          href={GETBLOCK_LINKS.blogSolanaLatencyEurope}
          className="text-blue-700 underline-offset-2 hover:underline dark:text-cyan-300"
          target="_blank"
          rel="noreferrer"
        >
          GetBlock’s Europe latency write-up
        </a>
        .
      </p>
      <div className="mt-6 space-y-6">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <span className="font-medium text-slate-800 dark:text-slate-100">
                {row.label}
              </span>
              <span className="font-mono text-xs text-blue-800 dark:text-cyan-300">
                {row.note}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div
                className="relative h-4 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200 ring-1 ring-slate-300/40 dark:bg-slate-800 dark:ring-white/10"
                role="presentation"
              >
                <div
                  className="gb-latency-shine relative h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-500 shadow-inner shadow-blue-900/10 dark:from-cyan-500 dark:via-emerald-400 dark:to-cyan-400"
                  style={{ width: `${Math.min(100, (row.ms / maxMs) * 100)}%` }}
                >
                  <span className="sr-only">{row.ms}ms scale</span>
                </div>
              </div>
              <span className="w-14 shrink-0 text-right font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {row.ms}ms
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-white/10">
        <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600 dark:bg-white/5 dark:text-slate-400">
          0ms
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600 dark:bg-white/5 dark:text-slate-400">
          25ms
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600 dark:bg-white/5 dark:text-slate-400">
          50ms
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600 dark:bg-white/5 dark:text-slate-400">
          100ms scale
        </span>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
        Top-5 worldwide positioning and 30–60% / up to 2× comparisons are from the
        same benchmark narrative—validate against your own probes and regions.
      </p>
    </figure>
  )
}
