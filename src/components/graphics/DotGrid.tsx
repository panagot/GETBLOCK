import { useId } from 'react'

/** Subtle background grid for section depth (decorative). */
export function DotGrid() {
  const rawId = useId().replace(/:/g, '')
  const fineId = `dot-fine-${rawId}`
  const coarseId = `dot-coarse-${rawId}`

  return (
    <svg
      className="absolute inset-0 size-full text-slate-300/80 dark:text-white/[0.08]"
      aria-hidden
    >
      <defs>
        <pattern id={fineId} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="0.9" fill="currentColor" />
        </pattern>
        <pattern id={coarseId} width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.1" fill="currentColor" opacity="0.35" />
        </pattern>
        <linearGradient id={`dot-fade-${rawId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.35" />
          <stop offset="40%" stopColor="white" stopOpacity="0" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${coarseId})`} />
      <rect width="100%" height="100%" fill={`url(#${fineId})`} />
      <rect width="100%" height="100%" fill={`url(#dot-fade-${rawId})`} className="dark:opacity-0" />
    </svg>
  )
}
