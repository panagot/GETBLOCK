import { getblockSocialLinks, GETBLOCK_LINKS } from '../data/getblockResources'

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/90 bg-white py-12 dark:border-white/5 dark:bg-slate-950/80">
      <div className="mx-auto max-w-6xl space-y-8 px-4 text-sm text-slate-600 sm:px-6 lg:px-8 dark:text-slate-400">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-500">
              Product & proof
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <a
                href={GETBLOCK_LINKS.solanaHub}
                className="font-medium text-blue-700 transition-colors hover:text-blue-900 dark:text-cyan-400 dark:hover:text-cyan-300"
                target="_blank"
                rel="noreferrer"
              >
                Solana hub
              </a>
              <a
                href={GETBLOCK_LINKS.blogIndex}
                className="underline-offset-2 transition-colors hover:text-slate-900 hover:underline dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                Blog
              </a>
              <a
                href={GETBLOCK_LINKS.docs}
                className="underline-offset-2 transition-colors hover:text-slate-900 hover:underline dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                Docs
              </a>
              <a
                href={GETBLOCK_LINKS.blogFastestSolanaRpc}
                className="underline-offset-2 transition-colors hover:text-slate-900 hover:underline dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                Fastest Solana RPC
              </a>
              <a
                href={GETBLOCK_LINKS.blogSolanaLatencyEurope}
                className="underline-offset-2 transition-colors hover:text-slate-900 hover:underline dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                Europe latency
              </a>
              <a
                href={GETBLOCK_LINKS.compareNodesSolanaMainnet}
                className="underline-offset-2 transition-colors hover:text-slate-900 hover:underline dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                CompareNodes
              </a>
              <a
                href={GETBLOCK_LINKS.home}
                className="font-medium text-blue-700 transition-colors hover:text-blue-900 dark:text-cyan-400 dark:hover:text-cyan-300"
                target="_blank"
                rel="noreferrer"
              >
                getblock.io
              </a>
            </div>
          </div>
          <div className="lg:max-w-md lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-500">
              Community
            </p>
            <div className="mt-3 flex flex-wrap gap-2 lg:justify-end">
              {getblockSocialLinks.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400/45 hover:text-blue-900 dark:border-white/10 dark:bg-slate-900/50 dark:text-slate-200 dark:hover:border-cyan-500/25 dark:hover:text-cyan-100"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-500 sm:text-left">
          <p>
            Demo layout for creators — not an official GetBlock legal page. ©{' '}
            {new Date().getFullYear()} your project; GetBlock is a trademark of its
            respective owner.
          </p>
        </div>
      </div>
    </footer>
  )
}
