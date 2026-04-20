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
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
          Solana execution stack
        </p>
        <h1
          id="stack-hub-heading"
          className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Choose a topic
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
          Each subject opens on its own page so you can share direct links, keep
          tabs focused, and avoid endless scrolling on the main site.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stackTopicNavItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.to}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 shadow-sm transition-colors hover:border-cyan-500/35 hover:bg-cyan-50/50 dark:border-white/10 dark:bg-slate-900/40 dark:hover:border-cyan-500/30 dark:hover:bg-cyan-950/25"
              >
                <span className="text-base font-semibold text-slate-900 dark:text-white">
                  {item.label}
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-700 dark:text-cyan-300">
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

        <p className="mt-10 text-sm text-slate-500 dark:text-slate-500">
          Tip: use the <strong className="font-medium text-slate-700 dark:text-slate-300">Stack</strong>{' '}
          menu in the header from any page for quick jumps.
        </p>
      </div>
    </section>
  )
}
