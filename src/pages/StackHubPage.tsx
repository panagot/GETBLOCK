import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { stackTopicNavItems } from '../data/stackTopicNav'

export function StackHubPage() {
  return (
    <section
      className="border-b border-slate-200/90 bg-white py-14 dark:border-white/5 dark:bg-slate-950 sm:py-16"
      aria-labelledby="stack-hub-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-800 dark:text-cyan-300">
          Solana execution stack
        </p>
        <h1
          id="stack-hub-heading"
          className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Nine product angles — plus a pricing snapshot
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Every card is its own URL with expanded copy, schematic figures where they help,
          and a short “before you post” checklist. Drop a link in a thread, slide deck, or
          write-up so readers land on HFT/MEV, StreamFirst, benchmarks, SLA, plugins,
          IndexFirst, pricing—or whichever angle you are highlighting.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stackTopicNavItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.to}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 shadow-sm transition-colors hover:border-blue-500/35 hover:bg-blue-50/60 dark:border-white/10 dark:bg-slate-900/40 dark:hover:border-cyan-500/30 dark:hover:bg-cyan-950/25"
              >
                <div>
                  <span className="text-base font-semibold text-slate-900 dark:text-white">
                    {item.label}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.teaser}
                  </span>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-cyan-300">
                  Open page
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 max-w-3xl rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-indigo-50/40 p-6 dark:border-white/10 dark:from-slate-900/40 dark:to-cyan-950/15 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            Submission tip
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Lead with the topic page that best matches your story (e.g.{' '}
            <Link
              to="/stack/benchmarks"
              className="font-medium text-blue-700 underline-offset-2 hover:underline dark:text-cyan-400"
            >
              benchmarks
            </Link>{' '}
            for third-party tables,{' '}
            <Link
              to="/stack/tradefirst"
              className="font-medium text-blue-700 underline-offset-2 hover:underline dark:text-cyan-400"
            >
              TradeFirst
            </Link>{' '}
            for end-to-end bundles). Each page ends with primary-source links and a compact
            reviewer checklist—use them as your credibility footer.
          </p>
        </div>

        <p className="mt-8 text-sm text-slate-500 dark:text-slate-500">
          Tip: use the <strong className="font-medium text-slate-700 dark:text-slate-300">Stack</strong>{' '}
          menu in the header from any page for quick jumps.
        </p>
      </div>
    </section>
  )
}
