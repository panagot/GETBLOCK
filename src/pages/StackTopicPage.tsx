import { Link, Navigate, useParams } from 'react-router-dom'
import { productAngles } from '../data/solanaMissionContent'
import { stackTopicIds } from '../data/stackTopicNav'
import { TopicFurtherReading } from '../components/GetBlockResources'
import { PricingTablePanel } from '../components/stack/PricingTablePanel'
import { renderBullet } from '../components/stack/renderBullet'
import { StackTopicVisuals } from '../components/stack/StackTopicVisuals'
import { TopicIcon } from '../components/stack/topicIcons'

export function StackTopicPage() {
  const { topicId } = useParams<{ topicId: string }>()

  if (!topicId || !stackTopicIds.has(topicId)) {
    return <Navigate to="/stack" replace />
  }

  if (topicId === 'pricing-table') {
    return (
      <article className="border-b border-slate-200/90 bg-white py-12 dark:border-white/5 dark:bg-slate-950 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              to="/stack"
              className="text-sm font-medium text-blue-700 hover:underline dark:text-cyan-400"
            >
              ← Stack hub
            </Link>
            <div className="mt-6 flex items-start gap-4">
              <TopicIcon topicId="pricing-table" />
              <div className="min-w-0">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  Indicative pricing snapshot
                </h1>
                <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
                  SKUs and bundle anchors for one-pagers, threads, and procurement
                  discussions.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Use this page as the authoritative line-item view: each row is meant to
                  be copy-pasted into decks or RFP responses. Pair it with the{' '}
                  <Link
                    to="/stack/pricing-value"
                    className="font-medium text-blue-700 underline-offset-2 hover:underline dark:text-cyan-400"
                  >
                    Pricing &amp; value
                  </Link>{' '}
                  narrative for how bundles compose.
                </p>
              </div>
            </div>
          </div>

          <section
            className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start"
            aria-labelledby="pricing-howto-heading"
          >
            <div className="max-w-xl rounded-2xl border border-slate-200/90 bg-slate-50/80 p-6 dark:border-white/10 dark:bg-slate-900/40">
              <h2
                id="pricing-howto-heading"
                className="text-sm font-semibold uppercase tracking-wide text-blue-800 dark:text-cyan-300"
              >
                How to read this table
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <li>
                  <strong className="font-medium text-slate-900 dark:text-white">Monthly</strong>{' '}
                  figures are starting points—volume, region, and contract term can move
                  them.
                </li>
                <li>
                  <strong className="font-medium text-slate-900 dark:text-white">Bundles</strong>{' '}
                  like TradeFirst should be confirmed with sales before you cite them as
                  quotes.
                </li>
                <li>
                  <strong className="font-medium text-slate-900 dark:text-white">Plugins</strong>{' '}
                  stack on dedicated endpoints; note dependencies (e.g., Yellowstone +
                  shred acceleration) in your appendix.
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-indigo-50/30 p-6 dark:border-white/10 dark:from-slate-900/50 dark:to-cyan-950/20">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Submission checklist
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <li>Export or screenshot the table with a visible date in the browser.</li>
                <li>Attach GetBlock contact / sales thread for anything marked indicative.</li>
                <li>Cross-link benchmark sources if you pair pricing with latency claims.</li>
              </ul>
            </div>
          </section>

          <div className="mt-10 rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 dark:border-white/10 dark:bg-slate-900/40 sm:p-8">
            <PricingTablePanel />
          </div>
          <TopicFurtherReading topicId="pricing-table" />
          <p className="mt-10 max-w-3xl rounded-xl border border-amber-200/80 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-500/25 dark:bg-amber-950/30 dark:text-amber-100">
            <strong className="font-semibold">Before you post:</strong> confirm current
            prices and bundles with GetBlock—this table is a snapshot for storytelling,
            not a quote.
          </p>
        </div>
      </article>
    )
  }

  const angle = productAngles.find((a) => a.id === topicId)
  if (!angle) {
    return <Navigate to="/stack" replace />
  }

  const graphics = angle.graphics ?? []

  return (
    <article className="border-b border-slate-200/90 bg-white py-12 dark:border-white/5 dark:bg-slate-950 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Link
            to="/stack"
            className="text-sm font-medium text-blue-700 hover:underline dark:text-cyan-400"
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
              {angle.lede ? (
                <p className="mt-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {angle.lede}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 dark:border-white/10 dark:bg-slate-900/40 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-800 dark:text-cyan-300">
            At a glance
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-700 marker:text-blue-600 dark:text-slate-300 dark:marker:text-cyan-400">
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

        {graphics.length > 0 ? (
          <div className="mt-12">
            <StackTopicVisuals graphics={graphics} />
          </div>
        ) : null}

        {angle.detailSections?.map((section, idx) => (
          <section
            key={`${angle.id}-section-${idx}`}
            className="mx-auto mt-12 max-w-3xl border-t border-slate-200/80 pt-10 dark:border-white/10"
          >
            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              {section.heading}
            </h2>
            {section.body ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {section.body}
              </p>
            ) : null}
            {section.bullets?.length ? (
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 marker:text-blue-600 dark:text-slate-300 dark:marker:text-cyan-400">
                {section.bullets.map((b, j) => (
                  <li key={`${angle.id}-s${idx}-b${j}`}>{renderBullet(b)}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <div className="mx-auto mt-12 max-w-3xl">
          <TopicFurtherReading
            topicId={angle.id}
            extraLinks={angle.furtherReading}
          />
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-amber-200/80 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-500/25 dark:bg-amber-950/30 dark:text-amber-100">
          <p>
            <strong className="font-semibold">Before you post:</strong> double-check dates,
            benchmark setup, and live SKUs with GetBlock—numbers move with network load
            and product updates.
          </p>
          {angle.prePublishChecks?.length ? (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
              {angle.prePublishChecks.map((c, i) => (
                <li key={`${angle.id}-chk-${i}`}>{c}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  )
}
