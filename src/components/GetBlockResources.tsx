import { ExternalLink } from 'lucide-react'
import { externalArticles, GETBLOCK_LINKS } from '../data/getblockResources'

export function OfficialExternalLinks() {
  return (
    <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:divide-white/10 dark:border-white/10 dark:bg-slate-900/40 dark:shadow-none">
      {externalArticles.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="flex gap-3 px-4 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-white/5 sm:px-5"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink
              className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-cyan-400"
              aria-hidden
            />
            <span>
              <span className="font-medium text-slate-900 dark:text-white">{item.title}</span>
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

export function TopicFurtherReading({
  topicId,
  extraLinks,
}: {
  topicId: string
  extraLinks?: { label: string; href: string }[]
}) {
  const merged: { label: string; href: string }[] = [
    ...(extraLinks ?? []),
    { label: 'Solana on GetBlock (product hub)', href: GETBLOCK_LINKS.solanaHub },
    {
      label: 'How we built the fastest Solana RPC nodes (blog)',
      href: GETBLOCK_LINKS.blogFastestSolanaRpc,
    },
    {
      label: 'Solana latency in Europe (blog)',
      href: GETBLOCK_LINKS.blogSolanaLatencyEurope,
    },
  ]

  if (topicId === 'benchmarks') {
    merged.push({
      label: 'CompareNodes — Solana mainnet performance tables',
      href: GETBLOCK_LINKS.compareNodesSolanaMainnet,
    })
  }

  const seen = new Set<string>()
  const unique = merged.filter((l) => {
    if (seen.has(l.href)) return false
    seen.add(l.href)
    return true
  })

  return (
    <div className="mt-10 rounded-xl border border-slate-200/90 bg-white p-5 dark:border-white/10 dark:bg-slate-900/30 sm:p-6">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Further reading
      </h2>
      <ul className="mt-3 space-y-2 text-sm">
        {unique.map((link, i) => {
          const isHub = link.href === GETBLOCK_LINKS.solanaHub
          const isCompareNodes = link.href === GETBLOCK_LINKS.compareNodesSolanaMainnet
          const className = isHub
            ? 'font-medium text-blue-700 underline-offset-2 hover:underline dark:text-cyan-400'
            : isCompareNodes
              ? 'font-medium text-slate-800 underline-offset-2 hover:underline dark:text-slate-200'
              : 'text-slate-700 underline-offset-2 hover:underline dark:text-slate-300'
          return (
            <li key={`${link.href}-${i}`}>
              <a href={link.href} className={className} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function GetBlockResourcesBlock() {
  return (
    <section
      id="resources"
      className="scroll-mt-28 border-b border-slate-200/90 bg-gradient-to-b from-slate-50 to-slate-100/90 py-14 dark:border-white/5 dark:from-slate-900/40 dark:to-slate-950/50 sm:py-16"
      aria-labelledby="resources-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-800 dark:text-cyan-300">
            References
          </p>
          <h2
            id="resources-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            Official GetBlock links
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Blog, docs, Solana hub, engineering posts, and independent benchmark tables—
            useful whenever you want to cite primary sources.
          </p>
        </div>
        <div className="mt-10 max-w-3xl">
          <OfficialExternalLinks />
        </div>
      </div>
    </section>
  )
}
