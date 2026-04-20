import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { GetBlockResourcesBlock } from '../components/GetBlockResources'
import { ArchitectureFlowGraphic } from '../components/graphics/ArchitectureFlowGraphic'
import { DotGrid } from '../components/graphics/DotGrid'
import { HeroInfraGraphic } from '../components/graphics/HeroInfraGraphic'
import { TailDistributionGraphic } from '../components/graphics/TailDistributionGraphic'
import {
  Activity,
  Boxes,
  Cpu,
  Globe2,
  Layers3,
  Radio,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import { GETBLOCK_LINKS } from '../data/getblockResources'

function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex size-10 items-center justify-center rounded-lg border border-blue-600/30 bg-blue-50 text-blue-900 shadow-sm shadow-blue-900/10 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-300 dark:shadow-none">
      {children}
    </span>
  )
}

export function HomePage() {
  return (
    <>
      <section
        className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pt-20"
        aria-labelledby="hero-heading"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-600/25 bg-blue-50/90 px-3 py-1 text-xs font-medium uppercase tracking-wider text-blue-950 shadow-sm shadow-blue-900/10 dark:border-cyan-500/20 dark:bg-cyan-500/5 dark:text-cyan-200 dark:shadow-none">
              <Sparkles className="size-3.5" aria-hidden />
              Tier 1 blockchain infrastructure
            </p>
            <h1
              id="hero-heading"
              className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              Dedicated, low-latency Solana infrastructure built for execution
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              GetBlock helps desks and apps ship on Solana with modular pieces you can
              mix and match:{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">StreamFirst</span>{' '}
              (earlier data),{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">LandFirst</span>{' '}
              (smarter routing),{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">TradeFirst</span>{' '}
              (full trading stack), and{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">IndexFirst</span>{' '}
              (history &amp; ETL)—plus dedicated RPC when you need isolation from noisy
              neighbors.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/#contact"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                Get dedicated access
              </Link>
              <a
                href={GETBLOCK_LINKS.solanaHub}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100/80 dark:border-white/15 dark:text-white dark:hover:border-white/25 dark:hover:bg-white/5"
                target="_blank"
                rel="noreferrer"
              >
                Explore Solana on GetBlock
              </a>
            </div>
          </div>
          <div className="relative rounded-[1.75rem] border border-slate-200/95 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-4 shadow-[0_28px_80px_-28px_rgba(15,23,42,0.18)] ring-1 ring-slate-300/60 sm:p-5 dark:border-white/10 dark:bg-gradient-to-br dark:from-slate-900/55 dark:via-slate-950/35 dark:to-cyan-950/20 dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.55)] dark:ring-white/10">
            <HeroInfraGraphic />
          </div>
        </div>
        <dl className="mt-14 grid gap-6 sm:grid-cols-3 lg:mt-20">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/[0.06] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
            <dt className="font-mono text-xs uppercase tracking-wide text-slate-500 dark:text-slate-500">
              Execution posture
            </dt>
            <dd className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Predictable reads, stable subscriptions, and paths tuned for
              latency-sensitive workflows.
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/[0.06] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
            <dt className="font-mono text-xs uppercase tracking-wide text-slate-500 dark:text-slate-500">
              Dedicated footprint
            </dt>
            <dd className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Isolated capacity for your workloads—without noisy-neighbor
              contention on shared pools.
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/[0.06] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
            <dt className="font-mono text-xs uppercase tracking-wide text-slate-500 dark:text-slate-500">
              Modular stack
            </dt>
            <dd className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Compose RPC, websockets, routing, and observability as your strategy
              evolves.
            </dd>
          </div>
        </dl>
      </section>

      <section
        className="relative overflow-hidden border-y border-slate-200/90 bg-slate-100/80 py-10 dark:border-white/5 dark:bg-slate-900/40"
        aria-label="Trust highlights"
      >
        <div className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-100">
          <DotGrid />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <ShieldCheck className="size-5 text-indigo-600 dark:text-emerald-400" aria-hidden />
            Built for production uptime targets
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <Globe2 className="size-5 text-blue-600 dark:text-cyan-400" aria-hidden />
            Regions you can place next to your desk
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <Cpu className="size-5 text-violet-600 dark:text-violet-400" aria-hidden />
            Solana-native ops and support paths
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <Layers3 className="size-5 text-amber-600 dark:text-amber-400" aria-hidden />
            Add routing, feeds, and plugins as you grow
          </div>
        </div>
      </section>

      <section
        className="border-b border-slate-200/90 bg-white py-14 dark:border-white/5 dark:bg-slate-950/40"
        aria-labelledby="pipeline-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="pipeline-heading"
              className="text-sm font-semibold uppercase tracking-wider text-blue-800 dark:text-cyan-300"
            >
              Execution pipeline
            </h2>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              From your stack to dedicated Solana capacity
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Split the noisy edge (APIs, websockets, routing) from the quiet core
              (dedicated Solana). That split makes latency easier to reason about—and
              upgrades less scary.
            </p>
          </div>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 sm:p-6 dark:border-white/10 dark:bg-slate-900/50">
            <ArchitectureFlowGraphic />
          </div>
        </div>
      </section>

      <section
        className="border-b border-slate-200/90 bg-slate-50 py-12 dark:border-white/5 dark:bg-slate-900/30 sm:py-14"
        aria-labelledby="stack-pages-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="stack-pages-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Solana execution stack — dedicated pages
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Each topic has its own URL with deeper narrative, schematic figures where they
            help (latency bars, LandFirst routing, pipeline diagrams, tail-risk charts), and
            a reviewer checklist—built for threads, Looms, RFP appendixes, or a single link in
            a pitch email.
          </p>
          <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <li>
              <strong className="font-medium text-slate-800 dark:text-slate-200">Hub</strong>{' '}
              lists one-line teasers for every angle plus the line-item pricing table.
            </li>
            <li>
              <strong className="font-medium text-slate-800 dark:text-slate-200">Topic pages</strong>{' '}
              pair claims with “before you post” notes and outbound links to GetBlock hubs,
              blogs, and CompareNodes where relevant.
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/stack"
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              Open stack hub
            </Link>
            <Link
              to="/stack/benchmarks"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:text-white dark:hover:bg-white/5"
            >
              Example: Benchmarks + charts
            </Link>
            <Link
              to="/stack/hft-mev"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:text-white dark:hover:bg-white/5"
            >
              Example: HFT / MEV
            </Link>
          </div>
        </div>
      </section>

      <GetBlockResourcesBlock />

      <section
        id="performance"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
        aria-labelledby="performance-heading"
      >
        <div className="max-w-2xl">
          <h2
            id="performance-heading"
            className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Solana performance that respects tail latency
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Solana rewards systems that stay fast under bursts. Dedicated
            infrastructure helps teams reason about contention, placement, and
            feed stability—especially when every millisecond shapes decisions.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <figure className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none lg:p-8">
            <figcaption className="font-mono text-xs font-medium uppercase tracking-wide text-blue-800 dark:text-cyan-300">
              Illustrative relative latency (example only)
            </figcaption>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-500">
              Not a live benchmark. Replace with measured data from your environment
              when available.
            </p>
            <div className="mt-8 space-y-6">
              <div>
                <div className="flex justify-between text-sm text-slate-700 dark:text-slate-300">
                  <span>Dedicated endpoint (example profile)</span>
                  <span className="font-mono text-blue-800 dark:text-cyan-300">
                    Lower
                  </span>
                </div>
                <div
                  className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                  role="img"
                  aria-label="Illustrative bar: dedicated endpoint shows shorter relative latency than shared pool"
                >
                  <div className="h-full w-[32%] rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-cyan-500 dark:to-emerald-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm text-slate-700 dark:text-slate-300">
                  <span>Shared pool baseline (example profile)</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    Higher
                  </span>
                </div>
                <div
                  className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                  role="img"
                  aria-label="Illustrative bar: shared pool shows longer relative latency than dedicated"
                >
                  <div className="h-full w-full rounded-full bg-slate-400/90 dark:bg-slate-600/80" />
                </div>
              </div>
            </div>
          </figure>

          <TailDistributionGraphic />
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-slate-50 p-6 dark:border-white/10 dark:from-slate-900/80 dark:to-slate-950 lg:p-8">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Why tail latency matters for trading systems
          </h3>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-slate-600 dark:text-slate-400">
            <li>
              <span className="font-medium text-slate-800 dark:text-slate-200">
                P99 spikes
              </span>{' '}
              hurt landing probability and reaction time more than median metrics
              suggest.
            </li>
            <li>
              <span className="font-medium text-slate-800 dark:text-slate-200">
                Predictable websocket
              </span>{' '}
              behavior reduces resync storms during volatile slots.
            </li>
            <li>
              <span className="font-medium text-slate-800 dark:text-slate-200">
                Dedicated capacity
              </span>{' '}
              narrows the unknowns from neighbor load on shared gateways.
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
            MEV and HFT outcomes depend on many factors beyond RPC; messaging here
            focuses on infrastructure characteristics your team can evaluate—latency
            stability, throughput headroom, and operational control.
          </p>
        </div>
      </section>

      <section
        id="use-cases"
        className="relative border-t border-slate-200/90 bg-slate-100/70 py-20 dark:border-white/5 dark:bg-slate-900/30"
        aria-labelledby="use-cases-heading"
      >
        <div className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-70">
          <DotGrid />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="use-cases-heading"
            className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Built for teams who live in the hot path
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            From application builders to professional trading desks, the same theme
            repeats: you need infrastructure that stays boring when the network gets
            exciting.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <article className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none">
              <IconBadge>
                <Zap className="size-5" aria-hidden />
              </IconBadge>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                High-frequency trading
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Tighten the loop between market data ingestion, risk checks, and
                execution with low-latency reads and stable transport—so your
                automation spends less time waiting on infrastructure.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none">
              <IconBadge>
                <Activity className="size-5" aria-hidden />
              </IconBadge>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                MEV searchers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Reliable subscriptions and consistent node behavior reduce surprise
                jitter when you are monitoring pools, programs, and landing conditions
                across congested periods.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none">
              <IconBadge>
                <Globe2 className="size-5" aria-hidden />
              </IconBadge>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                Market makers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Keep quotes and hedging workflows responsive with throughput headroom
                and operational visibility—especially when multiple strategies share
                the same backbone.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none">
              <IconBadge>
                <Boxes className="size-5" aria-hidden />
              </IconBadge>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                Product teams &amp; platforms
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Ship user-facing Solana features with RPC you can scale, monitor, and
                segment—without forcing every workload through one brittle choke
                point.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="infrastructure"
        className="relative mx-auto max-w-6xl overflow-hidden px-4 py-20 sm:px-6 lg:px-8"
        aria-labelledby="infra-heading"
      >
        <div
          className="pointer-events-none absolute -right-24 top-24 size-[420px] rounded-full bg-blue-400/10 blur-3xl dark:bg-cyan-500/15"
          aria-hidden
        />
        <div className="relative">
          <h2
            id="infra-heading"
            className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Modular, execution-grade infrastructure
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            Mix and match the surfaces your system needs—then evolve them as
            strategies change. Dedicated Solana nodes anchor the stack; the rest
            composes around your routing, compliance, and observability choices.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <li className="rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none">
              <Radio className="mb-3 size-5 text-blue-600 dark:text-cyan-400" aria-hidden />
              <h3 className="font-semibold text-slate-900 dark:text-white">
                HTTP / JSON-RPC
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Production-grade request paths for queries, simulations, and
                submission workflows.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none">
              <Activity className="mb-3 size-5 text-indigo-600 dark:text-emerald-400" aria-hidden />
              <h3 className="font-semibold text-slate-900 dark:text-white">
                WebSocket subscriptions
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Account, program, log, and slot updates with transport stability that
                sensitive listeners depend on.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none">
              <Cpu className="mb-3 size-5 text-violet-600 dark:text-violet-400" aria-hidden />
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Dedicated endpoints
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Isolated capacity and clearer performance envelopes versus best-effort
                shared gateways.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none">
              <Globe2 className="mb-3 size-5 text-amber-600 dark:text-amber-400" aria-hidden />
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Regional placement
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Match infrastructure geography to your matching engine, signing
                cluster, or custody topology.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none">
              <Layers3 className="mb-3 size-5 text-sky-600 dark:text-sky-400" aria-hidden />
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Observability hooks
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Operational signals that help SRE and trading teams align on incidents,
                saturation, and regressions.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.02] dark:shadow-none">
              <Sparkles className="mb-3 size-5 text-fuchsia-600 dark:text-fuchsia-400" aria-hidden />
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Advanced execution tools
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Extend with GetBlock execution-oriented capabilities where
                offered—bundle routing, priority patterns, and partner workflows (exact
                SKUs vary; confirm with your account team).
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-slate-200/90 bg-gradient-to-b from-blue-600/[0.07] to-transparent py-20 dark:border-white/5 dark:from-cyan-500/10"
        aria-labelledby="cta-heading"
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id="cta-heading"
            className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Ready to stress-test your Solana stack?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Talk to GetBlock about dedicated Solana capacity, placement, and the
            execution surfaces your desk or platform needs next.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={GETBLOCK_LINKS.home}
              className="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              target="_blank"
              rel="noreferrer"
            >
              Contact GetBlock
            </a>
            <a
              href={GETBLOCK_LINKS.solanaHub}
              className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-6 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100/80 sm:w-auto dark:border-white/20 dark:text-white dark:hover:bg-white/5"
              target="_blank"
              rel="noreferrer"
            >
              Explore Solana nodes
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
