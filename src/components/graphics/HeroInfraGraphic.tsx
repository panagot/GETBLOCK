/**
 * Hero diagram: vertical “execution ladder” — edge workloads merge through Solana
 * into dedicated capacity (no hub-and-spoke; avoids orbit / label overlap).
 */
export function HeroInfraGraphic() {
  const cx = 220
  /** Edge row — all low-latency ingress roles share one plane */
  const edge = {
    y: 96,
    pills: [
      { id: 'hft', x: 108, label: 'HFT', w: 52 },
      { id: 'feeds', x: 220, label: 'Feeds', w: 60 },
      { id: 'mm', x: 332, label: 'MM', w: 52 },
    ],
  }
  const sol = { cx, y: 168, w: 92, h: 44, rx: 14 }
  /** Dedicated band; zone label sits under the Apps pill (bottom-left of panel) */
  const dedicated = {
    rect: { x: 32, y: 248, w: 376, h: 120 },
    rowY: 300,
    /** Baseline for “Dedicated capacity” — bottom-left of panel (same inset as “Edge plane”) */
    labelX: 48,
    labelY: 352,
    pills: [
      { id: 'apps', x: 132, label: 'Apps', w: 56 },
      { id: 'mev', x: 220, label: 'MEV', w: 52 },
      { id: 'routing', x: 308, label: 'Routing', w: 76 },
    ],
  }

  const edgePanel = { x: 32, y: 36, w: 376, h: 96 }

  /** Orthogonal trunk: three drops into one vertical spine to SOL */
  const edgeMergeY = 128
  const solTop = sol.y - sol.h / 2
  const solBot = sol.y + sol.h / 2
  const dedicatedPillTop = dedicated.rowY - 13

  const trunkPathsLight = [
    `M ${edge.pills[0].x} ${edge.y + 13} V ${edgeMergeY} H ${cx} V ${solTop}`,
    `M ${edge.pills[1].x} ${edge.y + 13} V ${edgeMergeY} H ${cx} V ${solTop}`,
    `M ${edge.pills[2].x} ${edge.y + 13} V ${edgeMergeY} H ${cx} V ${solTop}`,
  ]
  const fanPathsLight = [
    `M ${cx} ${solBot} V ${dedicatedPillTop - 28} H ${dedicated.pills[0].x} V ${dedicatedPillTop}`,
    `M ${cx} ${solBot} V ${dedicatedPillTop - 28} H ${dedicated.pills[1].x} V ${dedicatedPillTop}`,
    `M ${cx} ${solBot} V ${dedicatedPillTop - 28} H ${dedicated.pills[2].x} V ${dedicatedPillTop}`,
  ]

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div
        className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-blue-600/12 via-slate-200/50 to-indigo-400/14 blur-3xl dark:from-cyan-500/20 dark:via-slate-900/40 dark:to-emerald-600/15"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -inset-2 rounded-[1.75rem] ring-1 ring-slate-300/60 dark:ring-cyan-500/25"
        aria-hidden
      />
      <svg
        viewBox="0 0 440 400"
        className="relative w-full drop-shadow-[0_24px_56px_rgba(15,23,42,0.14)] dark:drop-shadow-[0_0_40px_rgba(34,211,238,0.12)]"
        role="img"
        aria-labelledby="hero-graphic-title hero-graphic-desc"
      >
        <title id="hero-graphic-title">Solana execution ladder</title>
        <desc id="hero-graphic-desc">
          Edge workloads HFT, Feeds, and MM converge through Solana; dedicated capacity
          runs Apps, MEV, and Routing below.
        </desc>
        <defs>
          <linearGradient id="hi-grad-light" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="hi-grad-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="hi-sol-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
          <linearGradient id="hi-sol-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0e7490" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
          <linearGradient id="hi-panel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="hi-panel-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
          <filter id="hi-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#0f172a" floodOpacity="0.08" />
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.05" />
          </filter>
          <pattern id="hi-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M20 0H0V20"
              fill="none"
              className="stroke-slate-300/35 dark:stroke-white/[0.04]"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>

        <rect
          x="16"
          y="16"
          width="408"
          height="368"
          rx="28"
          className="fill-[url(#hi-panel)] stroke-slate-300/90 dark:fill-[url(#hi-panel-dark)] dark:stroke-white/10"
          strokeWidth="1.25"
          filter="url(#hi-shadow)"
        />
        <rect
          x="16"
          y="16"
          width="408"
          height="368"
          rx="28"
          fill="url(#hi-grid)"
          className="pointer-events-none opacity-[0.45] dark:opacity-[0.35]"
        />

        {/* Edge plane */}
        <rect
          x={edgePanel.x}
          y={edgePanel.y}
          width={edgePanel.w}
          height={edgePanel.h}
          rx="16"
          className="fill-blue-50/95 stroke-blue-200/90 dark:fill-cyan-500/[0.12] dark:stroke-cyan-400/25"
          strokeWidth="1"
        />
        <text
          x="48"
          y="58"
          className="fill-blue-950 font-mono text-[10px] font-bold uppercase tracking-[0.2em] dark:fill-cyan-200"
        >
          Edge plane
        </text>

        {/* Trunk + fan connectors */}
        <g className="dark:hidden">
          {trunkPathsLight.map((d, i) => (
            <path
              key={`t-l-${i}`}
              d={d}
              fill="none"
              stroke="url(#hi-grad-light)"
              strokeWidth="1.75"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="gb-mesh-animated opacity-90"
            />
          ))}
          {fanPathsLight.map((d, i) => (
            <path
              key={`f-l-${i}`}
              d={d}
              fill="none"
              stroke="url(#hi-grad-light)"
              strokeWidth="1.75"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="gb-mesh-animated opacity-90"
            />
          ))}
        </g>
        <g className="hidden dark:block">
          {trunkPathsLight.map((d, i) => (
            <path
              key={`t-d-${i}`}
              d={d}
              fill="none"
              stroke="url(#hi-grad-dark)"
              strokeWidth="1.75"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="gb-mesh-animated opacity-88"
            />
          ))}
          {fanPathsLight.map((d, i) => (
            <path
              key={`f-d-${i}`}
              d={d}
              fill="none"
              stroke="url(#hi-grad-dark)"
              strokeWidth="1.75"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="gb-mesh-animated opacity-88"
            />
          ))}
        </g>

        {/* SOL core — horizontal execution capsule (not a radial hub) */}
        <rect
          x={sol.cx - sol.w / 2}
          y={sol.y - sol.h / 2}
          width={sol.w}
          height={sol.h}
          rx={sol.rx}
          className="fill-[url(#hi-sol-light)] stroke-blue-400/50 dark:fill-[url(#hi-sol-dark)] dark:stroke-emerald-400/45"
          strokeWidth="1.25"
        />
        <line
          x1={sol.cx - 28}
          y1={sol.y}
          x2={sol.cx + 28}
          y2={sol.y}
          className="stroke-white/25 dark:stroke-white/20"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <text
          x={sol.cx}
          y={sol.y + 5}
          textAnchor="middle"
          className="fill-white font-mono text-[13px] font-bold tracking-[0.12em] dark:fill-white"
        >
          SOL
        </text>

        {/* Dedicated capacity */}
        <rect
          x={dedicated.rect.x}
          y={dedicated.rect.y}
          width={dedicated.rect.w}
          height={dedicated.rect.h}
          rx="16"
          className="fill-slate-100/95 stroke-indigo-200/80 dark:fill-emerald-500/[0.1] dark:stroke-emerald-400/22"
          strokeWidth="1"
        />

        {/* Edge pills */}
        {edge.pills.map((p) => {
          const h = 26
          return (
            <g key={p.id}>
              <rect
                x={p.x - p.w / 2}
                y={edge.y - h / 2}
                width={p.w}
                height={h}
                rx="9"
                className="fill-white/95 stroke-blue-500/45 dark:fill-slate-900/90 dark:stroke-cyan-400/35"
                strokeWidth="1.1"
              />
              <text
                x={p.x}
                y={edge.y + 4}
                textAnchor="middle"
                className="fill-slate-800 font-mono text-[10px] font-semibold uppercase tracking-wide dark:fill-slate-100"
              >
                {p.label}
              </text>
            </g>
          )
        })}

        {/* Dedicated pills */}
        {dedicated.pills.map((p) => {
          const h = 26
          return (
            <g key={p.id}>
              <rect
                x={p.x - p.w / 2}
                y={dedicated.rowY - h / 2}
                width={p.w}
                height={h}
                rx="9"
                className="fill-white/95 stroke-indigo-400/50 dark:fill-slate-900/90 dark:stroke-emerald-400/40"
                strokeWidth="1.1"
              />
              <text
                x={p.x}
                y={dedicated.rowY + 4}
                textAnchor="middle"
                className="fill-slate-800 font-mono text-[10px] font-semibold uppercase tracking-wide dark:fill-slate-100"
              >
                {p.label}
              </text>
            </g>
          )
        })}
        <text
          x={dedicated.labelX}
          y={dedicated.labelY}
          textAnchor="start"
          className="fill-indigo-950 font-mono text-[10px] font-bold uppercase tracking-[0.18em] dark:fill-emerald-200"
        >
          Dedicated capacity
        </text>
      </svg>
    </div>
  )
}
