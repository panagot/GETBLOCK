/** Official URLs supplied by GetBlock for Solana positioning and benchmarks. */

export const GETBLOCK_LINKS = {
  solanaHub: 'https://getblock.io/chains/solana',
  home: 'https://getblock.io/',
  blogFastestSolanaRpc:
    'https://getblock.io/blog/how-we-built-the-fastest-solana-rpc-nodes/',
  blogSolanaLatencyEurope:
    'https://getblock.io/blog/solana-latency-in-europe-solid-getblock-leadership/',
  compareNodesSolanaMainnet:
    'https://www.comparenodes.com/performance/solana-mainnet-pro/',
} as const

export type ExternalArticle = {
  href: string
  title: string
  description: string
}

export const externalArticles: ExternalArticle[] = [
  {
    href: GETBLOCK_LINKS.solanaHub,
    title: 'Solana on GetBlock',
    description: 'Product overview, access paths, and how to get started.',
  },
  {
    href: GETBLOCK_LINKS.blogFastestSolanaRpc,
    title: 'How we built the fastest Solana RPC nodes',
    description: 'Engineering story behind low-latency Solana RPC.',
  },
  {
    href: GETBLOCK_LINKS.blogSolanaLatencyEurope,
    title: 'Solana latency in Europe',
    description: 'Regional latency leadership and what it means for desks.',
  },
  {
    href: GETBLOCK_LINKS.compareNodesSolanaMainnet,
    title: 'CompareNodes — Solana mainnet performance',
    description: 'Independent latency tables (e.g. Frankfurt benchmark context).',
  },
]

/** Short checklist aligned with typical bounty / campaign submission rules. */
export const creatorSubmissionChecklist: string[] = [
  'Publish **2+** short posts (e.g. X, LinkedIn) **or** **1+** long-form piece (thread, blog, video).',
  'Tag **@getblockio** and link **getblock.io/chains/solana** or **getblock.io**.',
  'Highlight **at least 1–2** Solana advantages (HFT/MEV, StreamFirst, LandFirst, benchmarks, SLA, pricing, etc.).',
  'Include a clear **CTA** (e.g. “Explore GetBlock Solana nodes: getblock.io/chains/solana”).',
  'Stay **factual**—avoid claims like “guaranteed inclusion” or “zero latency.”',
  'Optional: add charts, screenshots, or demos for engagement.',
]
