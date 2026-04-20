import { ExternalLink } from 'lucide-react'
import {
  creatorSubmissionChecklist,
  externalArticles,
  GETBLOCK_LINKS,
} from '../data/getblockResources'

function renderChecklistLine(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          const inner = part.slice(2, -2)
          return (
            <strong key={i} className="font-semibold text-slate-900 dark:text-white">
              {inner}
            </strong>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}

export function OfficialExternalLinks() {
  return (
    <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200/90 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-slate-900/40">
      {externalArticles.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="flex gap-3 px-4 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-white/5 sm:px-5"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink
              className="mt-0.5 size-4 shrink-0 text-cyan-600 dark:text-cyan-400"
              aria-hidden
            />
            <span>
              <span className="font-medium text-slate-900 dark:text-white">
                {item.title}
              </span>
              <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">
                {item.description}
              </span>
              <span className="mt-1 block font-mono text-xs text-slate-500 break-all dark:text-slate-500">
                {item.href}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function CreatorBountyCallout() {
  return (
    <div className="rounded-2xl border border-violet-200/90 bg-violet-50/80 p-6 dark:border-violet-500/25 dark:bg-violet-950/30 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-violet-800 dark:text-violet-200">
        Creator / bounty checklist
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
        GetBlock Solana low-latency infrastructure — content brief
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        Goal: grow awareness of dedicated low-latency Solana infrastructure—performance,
        HFT/MEV use cases, and modular execution-grade stacks. Use the official links
        above for citations; pull numbers from your topic pages and verify before you
        post.
      </p>
      <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
        {creatorSubmissionChecklist.map((line, i) => (
          <li key={i}>{renderChecklistLine(line)}</li>
        ))}
      </ul>
      <p className="mt-5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        Primary CTA for audiences:{' '}
        <a
          href={GETBLOCK_LINKS.solanaHub}
          className="font-medium text-cyan-700 underline-offset-2 hover:underline dark:text-cyan-400"
          target="_blank"
          rel="noreferrer"
        >
          Explore GetBlock Solana nodes
        </a>
        .
      </p>
    </div>
  )
}

export function TopicFurtherReading({ topicId }: { topicId: string }) {
  return (
    <div className="mt-10 rounded-xl border border-slate-200/90 bg-white p-5 dark:border-white/10 dark:bg-slate-900/30 sm:p-6">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Further reading
      </h2>
      <ul className="mt-3 space-y-2 text-sm">
        <li>
          <a
            href={GETBLOCK_LINKS.solanaHub}
            className="font-medium text-cyan-700 underline-offset-2 hover:underline dark:text-cyan-400"
            target="_blank"
            rel="noreferrer"
          >
            Solana on GetBlock (product hub)
          </a>
        </li>
        <li>
          <a
            href={GETBLOCK_LINKS.blogFastestSolanaRpc}
            className="text-slate-700 underline-offset-2 hover:underline dark:text-slate-300"
            target="_blank"
            rel="noreferrer"
          >
            How we built the fastest Solana RPC nodes (blog)
          </a>
        </li>
        <li>
          <a
            href={GETBLOCK_LINKS.blogSolanaLatencyEurope}
            className="text-slate-700 underline-offset-2 hover:underline dark:text-slate-300"
            target="_blank"
            rel="noreferrer"
          >
            Solana latency in Europe (blog)
          </a>
        </li>
        {topicId === 'benchmarks' ? (
          <li>
            <a
              href={GETBLOCK_LINKS.compareNodesSolanaMainnet}
              className="font-medium text-slate-800 underline-offset-2 hover:underline dark:text-slate-200"
              target="_blank"
              rel="noreferrer"
            >
              CompareNodes — Solana mainnet performance tables
            </a>
          </li>
        ) : null}
      </ul>
    </div>
  )
}

export function GetBlockResourcesBlock() {
  return (
    <section
      className="border-b border-slate-200/90 bg-slate-50 py-14 dark:border-white/5 dark:bg-slate-900/25 sm:py-16"
      aria-labelledby="resources-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="resources-heading"
          className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          Official links &amp; proof points
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-400">
          Use these GetBlock pages and third-party benchmarks when you write threads,
          blogs, or decks—so claims stay traceable and accurate.
        </p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <OfficialExternalLinks />
          <CreatorBountyCallout />
        </div>
      </div>
    </section>
  )
}
