import { GETBLOCK_LINKS } from '../data/getblockResources'

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/90 py-10 dark:border-white/5">
      <div className="mx-auto max-w-6xl space-y-6 px-4 text-sm text-slate-500 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start">
          <a
            href={GETBLOCK_LINKS.solanaHub}
            className="text-cyan-700 transition-colors hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300"
            target="_blank"
            rel="noreferrer"
          >
            Solana hub
          </a>
          <a
            href={GETBLOCK_LINKS.blogFastestSolanaRpc}
            className="text-slate-600 underline-offset-2 transition-colors hover:text-slate-800 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
            target="_blank"
            rel="noreferrer"
          >
            Fastest RPC (blog)
          </a>
          <a
            href={GETBLOCK_LINKS.blogSolanaLatencyEurope}
            className="text-slate-600 underline-offset-2 transition-colors hover:text-slate-800 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
            target="_blank"
            rel="noreferrer"
          >
            Europe latency (blog)
          </a>
          <a
            href={GETBLOCK_LINKS.compareNodesSolanaMainnet}
            className="text-slate-600 underline-offset-2 transition-colors hover:text-slate-800 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
            target="_blank"
            rel="noreferrer"
          >
            CompareNodes
          </a>
          <a
            href={GETBLOCK_LINKS.home}
            className="text-cyan-700 transition-colors hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300"
            target="_blank"
            rel="noreferrer"
          >
            getblock.io
          </a>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} GetBlock demo page. Replace with legal links
            and brand assets from your marketing kit.
          </p>
        </div>
      </div>
    </footer>
  )
}
