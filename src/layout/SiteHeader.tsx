import { ChevronDown, Menu, X } from 'lucide-react'
import type { MouseEvent as ReactMouseEvent, RefObject } from 'react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ThemeToggle } from '../components/ThemeToggle'
import { GETBLOCK_LINKS } from '../data/getblockResources'
import { stackTopicNavItems } from '../data/stackTopicNav'

const pageSectionLinks = [
  { to: '/#resources', label: 'References' },
  { to: '/#performance', label: 'Performance' },
  { to: '/#use-cases', label: 'Use cases' },
  { to: '/#infrastructure', label: 'Infrastructure' },
  { to: '/#contact', label: 'Contact' },
] as const

function useCloseOnOutsideAndEscape(
  open: boolean,
  setOpen: (v: boolean) => void,
  rootRef: RefObject<HTMLDivElement | null>,
) {
  const close = useCallback(() => setOpen(false), [setOpen])

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close, rootRef])

  return close
}

function DropdownPanel({
  id,
  children,
  align = 'left',
  className = '',
  'aria-label': ariaLabel,
}: {
  id: string
  children: ReactNode
  align?: 'left' | 'right'
  className?: string
  'aria-label'?: string
}) {
  return (
    <div
      id={id}
      role="menu"
      aria-label={ariaLabel}
      className={`absolute z-50 mt-2 max-h-[min(75vh,22rem)] w-[min(100vw-2rem,20rem)] overflow-y-auto rounded-xl border border-slate-200/95 bg-white py-2 shadow-xl dark:border-white/10 dark:bg-slate-900 ${
        align === 'right' ? 'right-0' : 'left-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function StackNavMenu({ stackActive }: { stackActive: boolean }) {
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const close = useCloseOnOutsideAndEscape(open, setOpen, rootRef)

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm transition-colors ${
          open || stackActive
            ? 'bg-slate-100 font-medium text-slate-900 dark:bg-white/10 dark:text-white'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
        }`}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        Stack
        <ChevronDown
          className={`size-4 opacity-70 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      {open ? (
        <DropdownPanel id={menuId} aria-label="Stack navigation menu">
          <div className="border-b border-slate-100 px-3 py-2 dark:border-white/10">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Stack
            </p>
          </div>
          <ul className="py-1">
            <li role="none">
              <Link
                role="menuitem"
                to="/stack"
                className="block px-3 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-blue-50 hover:text-blue-950 dark:text-slate-200 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-50"
                onClick={close}
              >
                All topics (hub)
              </Link>
            </li>
            {stackTopicNavItems.map((item) => (
              <li key={item.id} role="none">
                <Link
                  role="menuitem"
                  to={item.to}
                  className="block px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </DropdownPanel>
      ) : null}
    </div>
  )
}

function PageSectionsMenu() {
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const close = useCloseOnOutsideAndEscape(open, setOpen, rootRef)

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm transition-colors ${
          open
            ? 'bg-slate-100 font-medium text-slate-900 dark:bg-white/10 dark:text-white'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
        }`}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        Sections
        <ChevronDown
          className={`size-4 opacity-70 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      {open ? (
        <DropdownPanel
          id={menuId}
          align="right"
          aria-label="Homepage sections menu"
        >
          <div className="border-b border-slate-100 px-3 py-2 dark:border-white/10">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              On the homepage
            </p>
          </div>
          <ul className="py-1">
            {pageSectionLinks.map((item) => (
              <li key={item.to} role="none">
                <Link
                  role="menuitem"
                  to={item.to}
                  className="block px-3 py-2.5 text-sm text-slate-800 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-white"
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </DropdownPanel>
      ) : null}
    </div>
  )
}

function MobileNavDrawer({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { pathname } = useLocation()
  const skipPathCloseRef = useRef(true)

  useEffect(() => {
    if (skipPathCloseRef.current) {
      skipPathCloseRef.current = false
      return
    }
    onClose()
  }, [pathname, onClose])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      id="mobile-nav-drawer"
      className="fixed inset-x-0 bottom-0 top-[4.25rem] z-[60] flex flex-col border-t border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-950 md:hidden"
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-white/10">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">Menu</span>
        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Stack
        </p>
        <ul className="mt-2 space-y-1">
          <li>
            <Link
              to="/stack"
              className={`block rounded-lg px-3 py-2.5 text-sm ${
                pathname === '/stack' || pathname.startsWith('/stack/')
                  ? 'bg-blue-50 font-medium text-blue-950 dark:bg-cyan-950/40 dark:text-cyan-100'
                  : 'text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5'
              }`}
              onClick={onClose}
            >
              All topics (hub)
            </Link>
          </li>
          {stackTopicNavItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.to}
                className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                onClick={onClose}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Homepage
        </p>
        <ul className="mt-2 space-y-1">
          {pageSectionLinks.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="block rounded-lg px-3 py-2.5 text-sm text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5"
                onClick={onClose}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={GETBLOCK_LINKS.solanaHub}
          className="mt-6 block rounded-lg border border-slate-200 px-3 py-2.5 text-center text-sm font-medium text-blue-800 dark:border-white/10 dark:text-cyan-100"
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
        >
          Explore Solana on GetBlock
        </a>
      </nav>
    </div>
  )
}

export function SiteHeader() {
  const location = useLocation()
  const navigate = useNavigate()
  const { pathname } = location
  const stackSectionActive =
    pathname === '/stack' || pathname.startsWith('/stack/')
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobile = useCallback(() => setMobileOpen(false), [])

  const goHome = useCallback(
    (e: ReactMouseEvent<HTMLAnchorElement>) => {
      if (pathname !== '/') return
      e.preventDefault()
      if (location.hash) {
        navigate({ pathname: '/', hash: '' }, { replace: true })
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [location.hash, navigate, pathname],
  )

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/92 shadow-sm shadow-slate-900/[0.04] backdrop-blur-md dark:border-white/5 dark:bg-slate-950/80 dark:shadow-none">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8">
        <Link
          to="/"
          onClick={goHome}
          className="flex min-w-0 shrink items-center gap-2.5 text-left font-semibold tracking-tight text-slate-900 transition-opacity hover:opacity-90 focus-visible:outline-offset-8 dark:text-white"
          aria-label="GETBLOCK — home"
        >
          <span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text font-mono text-sm font-bold tracking-[0.12em] text-transparent sm:text-base dark:from-cyan-400 dark:to-emerald-400">
            GETBLOCK
          </span>
          <span className="hidden h-4 w-px shrink-0 bg-slate-300 sm:block dark:bg-white/20" aria-hidden />
          <span className="hidden max-w-[10rem] truncate font-sans text-xs font-medium text-slate-600 lg:max-w-none lg:text-sm dark:text-slate-400">
            Solana · Dedicated
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden min-w-0 flex-1 justify-center md:flex md:px-4"
        >
          <ul className="flex items-center gap-1 lg:gap-2">
            <li>
              <StackNavMenu stackActive={stackSectionActive} />
            </li>
            <li>
              <PageSectionsMenu />
            </li>
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>

          <ThemeToggle />

          <Link
            to="/#contact"
            className="hidden rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-opacity hover:opacity-95 sm:inline-flex dark:from-cyan-500 dark:to-emerald-500 dark:text-slate-950 dark:shadow-cyan-500/25"
          >
            <span className="hidden lg:inline">Get dedicated access</span>
            <span className="lg:hidden">Access</span>
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-200/90 px-4 py-2 dark:border-white/5 md:hidden">
        <Link
          to="/#contact"
          className="flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-semibold text-white dark:from-cyan-500 dark:to-emerald-500 dark:text-slate-950"
          onClick={closeMobile}
        >
          Get dedicated access
        </Link>
      </div>

      <MobileNavDrawer open={mobileOpen} onClose={closeMobile} />
    </header>
  )
}
