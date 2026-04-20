/** Decorative mesh: clients → edge → dedicated Solana capacity (not to scale). */
export function HeroInfraGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div
        className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-cyan-400/25 via-emerald-400/12 to-violet-500/20 blur-3xl dark:from-cyan-500/30 dark:via-emerald-500/12 dark:to-violet-600/25"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -inset-2 rounded-[1.75rem] ring-1 ring-cyan-500/15 dark:ring-cyan-400/20"
        aria-hidden
      />
      <svg
        viewBox="0 0 440 380"
        className="relative w-full drop-shadow-md dark:drop-shadow-[0_0_32px_rgba(34,211,238,0.14)]"
        role="img"
        aria-labelledby="hero-graphic-title hero-graphic-desc"
      >
        <title id="hero-graphic-title">Infrastructure mesh illustration</title>
        <desc id="hero-graphic-desc">
          Stylized diagram showing trading clients connecting through an edge
          layer to dedicated Solana nodes.
        </desc>
        <defs>
          <linearGradient id="h-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="55%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="h-panel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(255 255 255 / 0.95)" />
            <stop offset="100%" stopColor="rgb(248 250 252 / 0.88)" />
          </linearGradient>
          <linearGradient id="h-panel-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(15 23 42 / 0.92)" />
            <stop offset="100%" stopColor="rgb(2 6 23 / 0.85)" />
          </linearGradient>
          <radialGradient id="h-node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
          <filter id="h-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.12" />
          </filter>
          <filter id="h-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect
          x="20"
          y="20"
          width="400"
          height="340"
          rx="30"
          className="fill-[url(#h-panel)] stroke-slate-300/90 dark:fill-[url(#h-panel-dark)] dark:stroke-white/12"
          strokeWidth="1.25"
          filter="url(#h-soft-shadow)"
        />
        {/* Layer bands */}
        <rect
          x="36"
          y="44"
          width="368"
          height="56"
          rx="12"
          className="fill-cyan-500/[0.06] stroke-cyan-500/15 dark:fill-cyan-400/[0.08] dark:stroke-cyan-400/20"
          strokeWidth="1"
        />
        <rect
          x="36"
          y="268"
          width="368"
          height="76"
          rx="12"
          className="fill-emerald-500/[0.05] stroke-emerald-500/12 dark:fill-emerald-400/[0.07] dark:stroke-emerald-400/18"
          strokeWidth="1"
        />
        <text
          x="48"
          y="74"
          className="fill-cyan-700 font-mono text-[9px] font-semibold uppercase tracking-widest dark:fill-cyan-300"
        >
          Edge plane
        </text>
        <text
          x="48"
          y="298"
          className="fill-emerald-800 font-mono text-[9px] font-semibold uppercase tracking-widest dark:fill-emerald-300"
        >
          Dedicated capacity
        </text>
        {/* Animated mesh */}
        <g opacity="0.92" stroke="url(#h-grad)" strokeWidth="1.35" fill="none" strokeLinecap="round">
          <path className="gb-mesh-animated" d="M88 128 L220 178 L352 128" />
          <path className="gb-mesh-animated" d="M88 248 L220 198 L352 248" />
          <path className="gb-mesh-animated" d="M88 128 L88 248" />
          <path className="gb-mesh-animated" d="M352 128 L352 248" />
          <path className="gb-mesh-animated" d="M220 178 L220 112" />
          <path className="gb-mesh-animated" d="M220 178 L220 308" />
        </g>
        {/* Client nodes */}
        <g className="text-slate-500 dark:text-slate-300">
          <circle cx="88" cy="128" r="16" className="fill-white stroke-current dark:fill-slate-800" strokeWidth="1.1" />
          <circle cx="352" cy="128" r="16" className="fill-white stroke-current dark:fill-slate-800" strokeWidth="1.1" />
          <circle cx="88" cy="248" r="16" className="fill-white stroke-current dark:fill-slate-800" strokeWidth="1.1" />
          <circle cx="352" cy="248" r="16" className="fill-white stroke-current dark:fill-slate-800" strokeWidth="1.1" />
          <circle cx="220" cy="112" r="13" className="fill-white stroke-current dark:fill-slate-800" strokeWidth="1.1" />
          <circle cx="220" cy="308" r="13" className="fill-white stroke-current dark:fill-slate-800" strokeWidth="1.1" />
        </g>
        {/* Hub */}
        <circle cx="220" cy="178" r="48" fill="url(#h-node-glow)" className="gb-orbit-pulse" />
        <circle
          cx="220"
          cy="178"
          r="34"
          fill="url(#h-grad)"
          fillOpacity="0.2"
          filter="url(#h-glow)"
        />
        <circle
          cx="220"
          cy="178"
          r="24"
          className="fill-white stroke-cyan-500/50 dark:fill-slate-950 dark:stroke-cyan-400/60"
          strokeWidth="1.6"
        />
        <text
          x="220"
          y="184"
          textAnchor="middle"
          className="fill-slate-800 font-mono text-[12px] font-bold dark:fill-cyan-50"
        >
          SOL
        </text>
        <text
          x="88"
          y="162"
          textAnchor="middle"
          className="fill-slate-600 font-mono text-[9px] font-semibold uppercase dark:fill-slate-400"
        >
          HFT
        </text>
        <text
          x="352"
          y="162"
          textAnchor="middle"
          className="fill-slate-600 font-mono text-[9px] font-semibold uppercase dark:fill-slate-400"
        >
          MM
        </text>
        <text
          x="88"
          y="282"
          textAnchor="middle"
          className="fill-slate-600 font-mono text-[9px] font-semibold uppercase dark:fill-slate-400"
        >
          Apps
        </text>
        <text
          x="352"
          y="282"
          textAnchor="middle"
          className="fill-slate-600 font-mono text-[9px] font-semibold uppercase dark:fill-slate-400"
        >
          MEV
        </text>
        <text
          x="220"
          y="96"
          textAnchor="middle"
          className="fill-slate-700 font-mono text-[10px] font-semibold uppercase tracking-wide dark:fill-slate-200"
        >
          Feeds
        </text>
        <text
          x="220"
          y="334"
          textAnchor="middle"
          className="fill-slate-700 font-mono text-[10px] font-semibold uppercase tracking-wide dark:fill-slate-200"
        >
          Routing
        </text>
      </svg>
    </div>
  )
}
