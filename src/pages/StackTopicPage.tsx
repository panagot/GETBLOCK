import { Link, Navigate, useParams } from 'react-router-dom'
import { productAngles } from '../data/solanaMissionContent'
import { stackTopicIds } from '../data/stackTopicNav'
import { TopicFurtherReading } from '../components/GetBlockResources'
import { LandFirstPathsGraphic } from '../components/graphics/LandFirstPathsGraphic'
import { LatencyBenchmarkBars } from '../components/graphics/LatencyBenchmarkBars'
import { PricingTablePanel } from '../components/stack/PricingTablePanel'
import { renderBullet } from '../components/stack/renderBullet'
import { TopicIcon } from '../components/stack/topicIcons'

export function StackTopicPage() {
  const { topicId } = useParams<{ topicId: string }>()

  if (!topicId || !stackTopicIds.has(topicId)) {
    return <Navigate to="/stack" replace />
  }

  if (topicId === 'pricing-table') {
    return (
      <article className="border-b border-slate-200/90 bg-white py-12 dark:border-white/5 dark:bg-slate-950 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/stack"
            className="text-sm font-medium text-cyan-700 hover:underline dark:text-cyan-400"
          >
            ← Stack hub
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <TopicIcon topicId="pricing-table" />
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Indicative pricing snapshot
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                SKUs and bundle anchors for one-pagers, threads, and procurement
                discussions.
              </p>
            </div>
          </div>
          <div className="mt-10 rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 dark:border-white/10 dark:bg-slate-900/40 sm:p-8">
            <PricingTablePanel />
          </div>
          <TopicFurtherReading topicId="pricing-table" />
        </div>
      </article>
    )
  }

  const angle = productAngles.find((a) => a.id === topicId)
  if (!angle) {
    return <Navigate to="/stack" replace />
  }

  return (
    <article className="border-b border-slate-200/90 bg-white py-12 dark:border-white/5 dark:bg-slate-950 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/stack"
          className="text-sm font-medium text-cyan-700 hover:underline dark:text-cyan-400"
        >
          ← Stack hub
        </Link>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
          <TopicIcon topicId={angle.id} />
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {angle.title}
            </h1>
            <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
              {angle.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 dark:border-white/10 dark:bg-slate-900/40 sm:p-8">
          <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-700 marker:text-cyan-600 dark:text-slate-300 dark:marker:text-cyan-400">
            {angle.bullets.map((b, i) => (
              <li key={`${angle.id}-${i}`}>{renderBullet(b)}</li>
            ))}
          </ul>
          {angle.footnote ? (
            <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
              {angle.footnote}
            </p>
          ) : null}
        </div>

        {angle.id === 'benchmarks' ? (
          <div className="mt-8">
            <LatencyBenchmarkBars />
          </div>
        ) : null}
        {angle.id === 'landfirst' ? (
          <div className="mt-8">
            <LandFirstPathsGraphic />
          </div>
        ) : null}

        <TopicFurtherReading topicId={angle.id} />

        <p className="mt-10 rounded-xl border border-amber-200/80 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-500/25 dark:bg-amber-950/30 dark:text-amber-100">
          <strong className="font-semibold">Accuracy note for creators:</strong>{' '}
          verify methodology, dates, and current SKUs with GetBlock before
          publishing performance or pricing claims.
        </p>
      </div>
    </article>
  )
}
