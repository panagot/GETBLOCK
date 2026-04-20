import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function MarketingLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    if (!id) return
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [pathname, hash])

  return (
    <div className="relative isolate min-h-svh overflow-x-hidden bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-200">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(ellipse_85%_58%_at_50%_-12%,rgba(37,99,235,0.14),transparent_58%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(34,211,238,0.22),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-[28rem] h-[420px] bg-[radial-gradient(ellipse_70%_50%_at_70%_0%,rgba(99,102,241,0.1),transparent_62%)] opacity-90 dark:hidden"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-44 h-px bg-gradient-to-r from-transparent via-blue-500/35 to-transparent dark:via-cyan-500/40"
        aria-hidden
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-slate-900 focus:shadow-lg dark:focus:bg-slate-900 dark:focus:text-cyan-100"
      >
        Skip to main content
      </a>

      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
