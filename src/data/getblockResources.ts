/** Official URLs supplied by GetBlock for Solana positioning and benchmarks. */

export const GETBLOCK_LINKS = {
  solanaHub: 'https://getblock.io/chains/solana',
  home: 'https://getblock.io/',
  blogIndex: 'https://getblock.io/blog',
  docs: 'https://getblock.io/docs',
  blogFastestSolanaRpc:
    'https://getblock.io/blog/how-we-built-the-fastest-solana-rpc-nodes/',
  blogSolanaLatencyEurope:
    'https://getblock.io/blog/solana-latency-in-europe-solid-getblock-leadership/',
  compareNodesSolanaMainnet:
    'https://www.comparenodes.com/performance/solana-mainnet-pro/',
} as const

export type SocialLink = {
  label: string
  href: string
}

/** Official community channels (public pages). */
export const getblockSocialLinks: SocialLink[] = [
  { label: 'X (Twitter)', href: 'https://x.com/getblockio' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/getblockio' },
  { label: 'YouTube', href: 'https://www.youtube.com/@GetBlockio' },
  { label: 'Telegram', href: 'https://t.me/getblockio_eng' },
  { label: 'Discord', href: 'https://discord.gg/getblock' },
]

export type ExternalArticle = {
  href: string
  title: string
  description: string
}

export const externalArticles: ExternalArticle[] = [
  {
    href: GETBLOCK_LINKS.blogIndex,
    title: 'GetBlock blog',
    description: 'Product news, engineering stories, and chain-specific guides.',
  },
  {
    href: GETBLOCK_LINKS.docs,
    title: 'GetBlock docs',
    description: 'Getting started, endpoints, and API reference for builders.',
  },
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
