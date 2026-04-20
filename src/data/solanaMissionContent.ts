/** Product angles & key facts for Solana marketing (source: internal brief). */

export type ProductAngle = {
  id: string
  title: string
  subtitle: string
  bullets: string[]
  footnote?: string
}

export const productAngles: ProductAngle[] = [
  {
    id: 'hft-mev',
    title: 'HFT & MEV performance',
    subtitle:
      'Earlier block visibility, faster execution, and stronger transaction landing for latency-sensitive strategies.',
    bullets: [
      'Transaction landing in **200ms–2s** vs. **5–10s** on typical standard RPC paths.',
      '**95%+** landing probability vs. **60–90%** with many standard RPC setups.',
      '**100–150ms** reduction in head-lag from accelerated shred reception.',
      'Most profitable MEV windows often exist for **<1 second** before the market equalizes—speed to signal and submit matters.',
    ],
    footnote:
      'Actual results vary with network conditions, strategy, and configuration. Use these figures as directional guidance, not guarantees.',
  },
  {
    id: 'streamfirst',
    title: 'StreamFirst advantage',
    subtitle:
      'Accelerated shred propagation and earlier state discovery for streaming stacks.',
    bullets: [
      '**25–30ms** faster end-to-end vs. standard Yellowstone gRPC in internal comparisons.',
      'Up to **140–150ms** earlier block visibility via an accelerated shred pipeline.',
      'Up to **~10ms** saved with an optimized Yellowstone plugin path.',
      'Multi-source shred aggregation from **high-stake validators** positioned early in the Turbine tree.',
    ],
  },
  {
    id: 'landfirst',
    title: 'LandFirst advantage',
    subtitle:
      'Intelligent multi-path transaction routing aimed at higher inclusion probability.',
    bullets: [
      '**3 parallel routing paths** in parallel: proprietary SWQoS, leased SWQoS via **bloXroute BDN**, and **Jito Block Engine**.',
      'Landing time **200ms–2s** vs. **5–10s** standard; **95%+** landing probability in supported configurations.',
      'Jito tip around **~$0.20** per transaction for auction-based inclusion (market-dependent).',
    ],
  },
  {
    id: 'tradefirst',
    title: 'TradeFirst bundle',
    subtitle:
      'All-in-one low-latency trading node for Solana—signal to execution on one managed footprint.',
    bullets: [
      'Full trading cycle: **+25–30ms** faster signal path (StreamFirst) through execution with **95%+** landing (LandFirst) where enabled.',
      'Fully **managed, pre-configured** setup—less time wiring plugins and more time iterating strategy.',
      'Indicative bundle pricing **~$4,000–5,000/mo** for the full stack (confirm with sales).',
      'Designed for teams that need **sub-slot** latency without running their own bare-metal ops program.',
    ],
  },
  {
    id: 'indexfirst',
    title: 'IndexFirst & historical data',
    subtitle:
      'Developer-friendly pipelines for analytics, research, and model-ready datasets.',
    bullets: [
      'ETL-friendly **SDK** for custom pipelines into your warehouse or lakehouse.',
      'Use cases: **backtesting**, **analytics dashboards**, **AI/ML** training on historical Solana state.',
      'Data indexed via the **SQD Network** stack for scalable historical access.',
    ],
  },
  {
    id: 'benchmarks',
    title: 'Low-latency benchmarks',
    subtitle:
      'Highlighting top latency results from third-party and internal testing.',
    bullets: [
      '**6ms** RPC latency in **Frankfurt — #1 in Europe** (verified by **CompareNodes**).',
      '**14–16ms** across other European hubs (**Amsterdam**, **London**).',
      '**<100ms** global average across **27** measured locations.',
      '**Top-5 worldwide** among leading Solana providers in the same benchmark set.',
      '**30–60%** faster than many typical providers; up to **2×** faster than standard Solana RPC in real-world testing scenarios.',
    ],
    footnote:
      'Benchmarks reflect specific test methodology and time windows. Re-run in your region and workload shape before capacity planning.',
  },
  {
    id: 'sla',
    title: 'Dedicated node SLA',
    subtitle: 'Enterprise-grade reliability for production trading and apps.',
    bullets: [
      '**99.99%+** uptime target with **SLA** backing on dedicated offerings.',
      '**<5-minute** support response from **Solana-native engineers**.',
      '**1,000+ RPS** with **no throttling** on eligible dedicated plans.',
      '**<0.5s** confirmation time for **99.9%** of transactions (network permitting).',
      'Global latency average **under 100ms** across the measured footprint.',
    ],
  },
  {
    id: 'plugins',
    title: 'Optimized plugins',
    subtitle: 'Yellowstone, bloXroute, and protection add-ons priced for clarity.',
    bullets: [
      '**Yellowstone gRPC** plugin from **$400/mo** — **25–30ms** faster vs. standard Yellowstone in cited comparisons.',
      'Combined with shred acceleration: up to **140–150ms** earlier state visibility in supported setups.',
      '**bloXroute WebSocket** plugin **$700/mo** for priority BDN routing and **95%+** observed landing probability in cited setups (not a universal guarantee).',
      '**MEV Protection** plugin (**Merkle**) from **$50/mo**.',
    ],
    footnote:
      'Inclusion and latency depend on network conditions and configuration—avoid implying guaranteed inclusion or zero latency.',
  },
  {
    id: 'pricing-value',
    title: 'Pricing & value',
    subtitle: 'Premium latency infrastructure packaged for predictable TCO.',
    bullets: [
      '**StreamFirst** add-ons total roughly **~$1,000/mo** (Shreds Gateway **$700/mo** + Yellowstone gRPC **$400/mo**).',
      '**LandFirst** (multi-path transaction routing) included at **no additional fee** vs. vendors that charge separately.',
      '**TradeFirst** full bundle around **$4,000–5,000/mo** all-in (indicative).',
      '**MEV Protection** plugin **$50/mo** for teams that want a simple protection SKU.',
    ],
    footnote:
      'Pricing is indicative and may change; confirm quotes, discounts, and contract terms with GetBlock sales.',
  },
]
