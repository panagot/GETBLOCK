/** Product angles & key facts for Solana marketing (source: internal brief). */

import { GETBLOCK_LINKS } from './getblockResources'

/** Which SVG blocks to render on `/stack/:topic` (order preserved). */
export type StackTopicGraphic =
  | 'latency-bars'
  | 'landfirst'
  | 'architecture'
  | 'tail-distribution'

export type DetailSection = {
  heading: string
  body?: string
  bullets?: string[]
}

export type FurtherReadingLink = {
  label: string
  href: string
}

export type ProductAngle = {
  id: string
  title: string
  subtitle: string
  /** One line for stack hub cards */
  hubTeaser: string
  /** Optional opener under the subtitle on the topic page */
  lede?: string
  bullets: string[]
  /** Deeper sections after the hero list + figures */
  detailSections?: DetailSection[]
  graphics?: StackTopicGraphic[]
  /** Short checklist reviewers can scan before publishing claims */
  prePublishChecks?: string[]
  furtherReading?: FurtherReadingLink[]
  footnote?: string
}

export const productAngles: ProductAngle[] = [
  {
    id: 'hft-mev',
    title: 'HFT & MEV performance',
    subtitle: 'Faster reads, faster sends—when the slot clock is not on your side.',
    hubTeaser:
      'Landing speed, shred head-start, and why sub-second MEV windows reward tight infrastructure.',
    lede:
      'High-frequency and MEV workflows rarely fail on median latency alone—they fail when tail latency widens, feeds stutter, or send paths contend with noisy neighbors. Dedicated capacity and accelerated ingress narrow those failure modes.',
    bullets: [
      'Transaction landing in **200ms–2s** vs. **5–10s** on typical standard RPC paths.',
      '**95%+** landing probability vs. **60–90%** with many standard RPC setups.',
      '**100–150ms** reduction in head-lag from accelerated shred reception.',
      'Most profitable MEV windows often exist for **<1 second** before the market equalizes—speed to signal and submit matters.',
    ],
    graphics: ['tail-distribution'],
    detailSections: [
      {
        heading: 'What to measure before you trust a provider',
        bullets: [
          '**End-to-end landing time** from your signing host to confirmation—not just RPC ping.',
          '**Feed stability** during volatile slots (websocket gaps, resync frequency).',
          '**Send path isolation**: whether your traffic shares gateways with unrelated workloads.',
        ],
      },
      {
        heading: 'How this page fits a submission narrative',
        body: 'Pair the schematic tail chart with your own regional measurements when possible. Independent tables (CompareNodes) are strongest when you cite methodology and date.',
      },
    ],
    prePublishChecks: [
      'Replace illustrative curves with measured histograms if you have them.',
      'State whether numbers are directional benchmarks vs. contractual guarantees.',
      'Link to primary benchmark sources in the “Further reading” block.',
    ],
    furtherReading: [
      { label: 'CompareNodes — Solana mainnet tables', href: GETBLOCK_LINKS.compareNodesSolanaMainnet },
    ],
    footnote:
      'Actual results vary with network conditions, strategy, and configuration. Use these figures as directional guidance, not guarantees.',
  },
  {
    id: 'streamfirst',
    title: 'StreamFirst advantage',
    subtitle: 'See state earlier by tightening how shreds reach your stack.',
    hubTeaser:
      'Earlier block visibility and a faster Yellowstone-class path for desks that live on the feed.',
    lede:
      'StreamFirst bundles optimizations around how data reaches you: multi-source shred aggregation, an accelerated pipeline into your consumers, and a tuned Yellowstone gRPC path when you need programmatic access.',
    bullets: [
      '**25–30ms** faster end-to-end vs. standard Yellowstone gRPC in internal comparisons.',
      'Up to **140–150ms** earlier block visibility via an accelerated shred pipeline.',
      'Up to **~10ms** saved with an optimized Yellowstone plugin path.',
      'Multi-source shred aggregation from **high-stake validators** positioned early in the Turbine tree.',
    ],
    graphics: ['architecture'],
    detailSections: [
      {
        heading: 'Where StreamFirst shows up in a stack diagram',
        body: 'Think of StreamFirst as tightening the left side of the execution ladder: your consumers sit closer to the validators that matter for your strategy, with fewer hops before state is actionable.',
      },
      {
        heading: 'Operational notes for reviewers',
        bullets: [
          'Call out **which consumer** you measured (websocket vs. gRPC vs. custom).',
          'Separate **visibility** (earlier read) from **send** performance (LandFirst / routing).',
          'Mention **region**—latency and turbine shape are not uniform worldwide.',
        ],
      },
    ],
    prePublishChecks: [
      'Keep “internal comparison” language unless you publish the full methodology.',
      'Attach dates to any benchmark screenshots.',
      'Cross-link LandFirst if your story also depends on send routing.',
    ],
    furtherReading: [
      { label: 'How we built fast Solana RPC nodes (engineering)', href: GETBLOCK_LINKS.blogFastestSolanaRpc },
    ],
  },
  {
    id: 'landfirst',
    title: 'LandFirst advantage',
    subtitle: 'Send once, route three ways—built to improve inclusion odds.',
    hubTeaser:
      'Parallel SWQoS, bloXroute BDN, and Jito paths—one submission surface, clearer odds.',
    lede:
      'LandFirst is designed for teams that want redundancy without operating three separate integrations. You keep one mental model while the router fans out across prioritized paths.',
    bullets: [
      '**3 parallel routing paths** in parallel: proprietary SWQoS, leased SWQoS via **bloXroute BDN**, and **Jito Block Engine**.',
      'Landing time **200ms–2s** vs. **5–10s** standard; **95%+** landing probability in supported configurations.',
      'Jito tip around **~$0.20** per transaction for auction-based inclusion (market-dependent).',
    ],
    graphics: ['landfirst'],
    detailSections: [
      {
        heading: 'How to read the schematic',
        body: 'The diagram is intentionally simplified: it highlights parallel ingress lanes merging toward inclusion, not every network hop. Use it as a map for conversations with traders and infra owners.',
      },
      {
        heading: 'Submission-friendly talking points',
        bullets: [
          'Emphasize **path diversity** (what happens when one lane degrades).',
          'Clarify **cost**: Jito tips and BDN leases move with markets—label them as variable.',
          'Pair with **benchmarks** page when you need third-party latency tables.',
        ],
      },
    ],
    prePublishChecks: [
      'Avoid implying guaranteed inclusion—use “supported configurations” language.',
      'Update Jito tip examples when markets move materially.',
      'If you screenshot the graphic, include the caption that it is schematic.',
    ],
  },
  {
    id: 'tradefirst',
    title: 'TradeFirst bundle',
    subtitle: 'One managed footprint from signal to fill—less wiring, more trading.',
    hubTeaser:
      'StreamFirst + LandFirst + managed setup—one story from feed to execution.',
    lede:
      'TradeFirst targets teams that want the combined advantage of earlier visibility and multi-path sends without stitching vendors themselves. Pricing is indicative—always confirm with sales before publishing quotes.',
    bullets: [
      'Full trading cycle: **+25–30ms** faster signal path (StreamFirst) through execution with **95%+** landing (LandFirst) where enabled.',
      'Fully **managed, pre-configured** setup—less time wiring plugins and more time iterating strategy.',
      'Indicative bundle pricing **~$4,000–5,000/mo** for the full stack (confirm with sales).',
      'Designed for teams that need **sub-slot** latency without running their own bare-metal ops program.',
    ],
    graphics: ['architecture', 'landfirst'],
    detailSections: [
      {
        heading: 'Why two visuals on this page',
        body: 'The pipeline graphic shows how modules compose end-to-end; the LandFirst schematic reinforces what happens at send time. Together they answer both “how does data arrive?” and “how do transactions get in?”',
      },
      {
        heading: 'Procurement checklist',
        bullets: [
          'Confirm **SKU list** and whether Yellowstone / shreds add-ons are in scope.',
          'Ask for **support SLAs** and escalation paths for market hours.',
          'Plan a **two-week bake-off** against your incumbent using the benchmarks page.',
        ],
      },
    ],
    prePublishChecks: [
      'Mark bundle pricing as indicative unless you attach a formal quote.',
      'List which regions you expect to trade from (feeds and sends are regional).',
      'If you cite landing probability, include the same footnote as LandFirst.',
    ],
    furtherReading: [{ label: 'Documentation index', href: GETBLOCK_LINKS.docs }],
  },
  {
    id: 'indexfirst',
    title: 'IndexFirst & historical data',
    subtitle: 'Historical Solana data and an SDK-friendly path to your warehouse.',
    hubTeaser:
      'ETL-friendly paths into your lakehouse—backtests, dashboards, and ML without re-solving ingestion.',
    lede:
      'IndexFirst is for teams that need trustworthy historical slices without operating their own archival fleet. Pair the SDK story with concrete warehouse destinations (Snowflake, BigQuery, S3…) in your submission if you can.',
    bullets: [
      'ETL-friendly **SDK** for custom pipelines into your warehouse or lakehouse.',
      'Use cases: **backtesting**, **analytics dashboards**, **AI/ML** training on historical Solana state.',
      'Data indexed via the **SQD Network** stack for scalable historical access.',
    ],
    detailSections: [
      {
        heading: 'Suggested architecture blurb for write-ups',
        body: 'Validators and live RPC give you the present; IndexFirst is about reproducible history—snapshots, account diffs, and replay-friendly exports that downstream models can trust.',
      },
      {
        heading: 'What judges often look for',
        bullets: [
          '**Freshness SLAs** (how far behind head is acceptable for your use case).',
          '**Schema stability** for pipelines that run nightly.',
          '**Cost model** vs. self-hosted Geyser + storage.',
        ],
      },
    ],
    prePublishChecks: [
      'Name the storage target and rough data volume if you show a pipeline diagram externally.',
      'Cite SQD/GetBlock docs links from the resources section where possible.',
      'Note compliance / retention requirements if you handle user-linked on-chain data.',
    ],
    furtherReading: [{ label: 'Documentation index', href: GETBLOCK_LINKS.docs }],
  },
  {
    id: 'benchmarks',
    title: 'Low-latency benchmarks',
    subtitle: 'Numbers you can cite—then re-measure in your own region.',
    hubTeaser:
      'CompareNodes leadership in Europe, global footprint, and how to cite responsibly.',
    lede:
      'Third-party benchmark tables are persuasive because they are independent—but they also age. Treat this page as a launchpad: cite the source, capture the date, and plan a re-run from your signing location.',
    bullets: [
      '**6ms** RPC latency in **Frankfurt — #1 in Europe** (verified by **CompareNodes**).',
      '**14–16ms** across other European hubs (**Amsterdam**, **London**).',
      '**<100ms** global average across **27** measured locations.',
      '**Top-5 worldwide** among leading Solana providers in the same benchmark set.',
      '**30–60%** faster than many typical providers; up to **2×** faster than standard Solana RPC in real-world testing scenarios.',
    ],
    graphics: ['latency-bars', 'tail-distribution'],
    detailSections: [
      {
        heading: 'How to pair the two charts',
        body: 'The bar figure is for headline latency comparisons; the distribution curve reminds readers that tail shape—not just median—changes trading outcomes. Use both when you have space.',
      },
      {
        heading: 'Reproducibility checklist',
        bullets: [
          'Record **tooling** (CompareNodes methodology link in Further reading).',
          'Capture **timestamp** visible in the UI when you screenshot tables.',
          'Run a **local ping / RPC** sanity check from your desk to show distance matters.',
        ],
      },
    ],
    prePublishChecks: [
      'Include benchmark date + methodology link alongside any screenshot.',
      'Do not crop out provider names if the table is competitive.',
      'Add a sentence that you re-measured or plan to re-measure post-submission if relevant.',
    ],
    furtherReading: [
      { label: 'CompareNodes — Solana mainnet performance tables', href: GETBLOCK_LINKS.compareNodesSolanaMainnet },
      { label: 'Solana latency in Europe (GetBlock blog)', href: GETBLOCK_LINKS.blogSolanaLatencyEurope },
    ],
    footnote:
      'Benchmarks reflect specific test methodology and time windows. Re-run in your region and workload shape before capacity planning.',
  },
  {
    id: 'sla',
    title: 'Dedicated node SLA',
    subtitle: 'SLA-backed uptime, fast human support, room to burst.',
    hubTeaser:
      'Uptime targets, Solana-native support, and throughput headroom for production desks.',
    lede:
      'SLA pages are where procurement meets engineering. Lead with measurable commitments you can defend, then layer the tail-latency story as the “why dedicated” rationale.',
    bullets: [
      '**99.99%+** uptime target with **SLA** backing on dedicated offerings.',
      '**<5-minute** support response from **Solana-native engineers**.',
      '**1,000+ RPS** with **no throttling** on eligible dedicated plans.',
      '**<0.5s** confirmation time for **99.9%** of transactions (network permitting).',
      'Global latency average **under 100ms** across the measured footprint.',
    ],
    graphics: ['tail-distribution'],
    detailSections: [
      {
        heading: 'Translating SLAs for a technical audience',
        body: 'Uptime and response-time SLAs cover the service boundary—Solana consensus still dictates finality and forks. Keep that distinction crisp to maintain credibility with senior reviewers.',
      },
      {
        heading: 'What to attach in a submission packet',
        bullets: [
          'A **one-page SLA summary** (even if redacted) beats adjectives.',
          'A **support escalation example** (severity → channel → time).',
          'A **capacity headroom** note: sustained vs. burst RPS.',
        ],
      },
    ],
    prePublishChecks: [
      'Verify SLA numbers against the latest contract PDF before wide distribution.',
      'Clarify what “network permitting” excludes (chain halts, etc.).',
      'If you juxtapose with shared pools, label the comparison fairly.',
    ],
  },
  {
    id: 'plugins',
    title: 'Optimized plugins',
    subtitle: 'Yellowstone, bloXroute, Merkle protection—SKUs with clear monthly prices.',
    hubTeaser:
      'Add-ons with transparent monthly anchors—Yellowstone, BDN websocket, MEV protection.',
    lede:
      'Plugins let you adopt acceleration incrementally: start with Yellowstone, add BDN when send reliability becomes the bottleneck, and layer MEV protection where it matches your risk model.',
    bullets: [
      '**Yellowstone gRPC** plugin from **$400/mo** — **25–30ms** faster vs. standard Yellowstone in cited comparisons.',
      'Combined with shred acceleration: up to **140–150ms** earlier state visibility in supported setups.',
      '**bloXroute WebSocket** plugin **$700/mo** for priority BDN routing and **95%+** observed landing probability in cited setups (not a universal guarantee).',
      '**MEV Protection** plugin (**Merkle**) from **$50/mo**.',
    ],
    graphics: ['architecture'],
    detailSections: [
      {
        heading: 'How plugins map to the execution ladder',
        body: 'Yellowstone and websocket plugins typically sit on the edge/read side; Merkle-style protection shapes what you sign before broadcast. The pipeline graphic helps non-Solana stakeholders see those layers.',
      },
      {
        heading: 'Pricing hygiene',
        bullets: [
          'Always mark prices as **starting at** unless you have a signed quote.',
          'Bundle StreamFirst add-ons when telling the **~$1k/mo** story (see Pricing & value).',
          'Note annual vs. monthly billing if you discuss TCO.',
        ],
      },
    ],
    prePublishChecks: [
      'Confirm current list prices on the live pricing table page.',
      'Avoid “guaranteed inclusion” phrasing for BDN—use observed probabilities with context.',
      'Cross-link benchmarks when latency claims are central to your argument.',
    ],
    furtherReading: [{ label: 'GetBlock blog index', href: GETBLOCK_LINKS.blogIndex }],
    footnote:
      'Inclusion and latency depend on network conditions and configuration—avoid implying guaranteed inclusion or zero latency.',
  },
  {
    id: 'pricing-value',
    title: 'Pricing & value',
    subtitle: 'Where the money goes—and what is bundled vs. add-on.',
    hubTeaser:
      'Rough monthly anchors for StreamFirst add-ons, LandFirst bundling, TradeFirst TCO.',
    lede:
      'This angle is for finance-friendly summaries: what stacks compose cleanly, what is recurring vs. variable (tips), and where to go for authoritative SKUs.',
    bullets: [
      '**StreamFirst** add-ons total roughly **~$1,000/mo** (Shreds Gateway **$700/mo** + Yellowstone gRPC **$400/mo**).',
      '**LandFirst** (multi-path transaction routing) included at **no additional fee** vs. vendors that charge separately.',
      '**TradeFirst** full bundle around **$4,000–5,000/mo** all-in (indicative).',
      '**MEV Protection** plugin **$50/mo** for teams that want a simple protection SKU.',
    ],
    detailSections: [
      {
        heading: 'How to use this alongside the pricing table page',
        body: 'Keep narrative numbers here and line-item SKUs on the dedicated pricing table route. That split helps readers who only need a bundle story vs. those who need procurement detail.',
      },
      {
        heading: 'Value framing that survives review',
        bullets: [
          'Separate **fixed infra** from **variable tips** (Jito) when comparing vendors.',
          'Call out **engineering time saved** on managed TradeFirst—often the hidden line item.',
          'Offer a **scenario**: e.g., 3-market maker desk with EU presence + US failover.',
        ],
      },
    ],
    prePublishChecks: [
      'Link to the pricing table page for SKU names your finance team can trace.',
      'Stamp “indicative” on any bundle totals without a quote.',
      'Note currency (USD) if your submission is international.',
    ],
    furtherReading: [{ label: 'GetBlock blog index', href: GETBLOCK_LINKS.blogIndex }],
    footnote:
      'Pricing is indicative and may change; confirm quotes, discounts, and contract terms with GetBlock sales.',
  },
]
