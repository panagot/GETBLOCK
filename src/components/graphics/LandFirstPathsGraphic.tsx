/** Schematic: three parallel submission paths converging on inclusion. */
export function LandFirstPathsGraphic() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-slate-900/60 dark:to-slate-950/50 sm:p-6">
      <figcaption className="mb-3 font-mono text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
        LandFirst — multi-path routing (schematic)
      </figcaption>
      <svg
        viewBox="0 0 560 220"
        className="w-full max-w-2xl text-slate-800 dark:text-slate-100"
        role="img"
        aria-labelledby="lf-title lf-desc"
      >
        <title id="lf-title">LandFirst parallel routing</title>
        <desc id="lf-desc">
          Three paths from your client to validators: proprietary SWQoS,
          bloXroute BDN leased SWQoS, and Jito Block Engine.
        </desc>
        <defs>
          <linearGradient id="lf-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="lf-violet" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>
          <filter id="lf-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="8" floodColor="#06b6d4" floodOpacity="0.15" />
          </filter>
          <marker
            id="lf-arrow"
            markerWidth="7"
            markerHeight="7"
            refX="6"
            refY="3.5"
            orient="auto"
          >
            <path d="M0,0 L7,3.5 L0,7 Z" className="fill-cyan-600 dark:fill-cyan-400" />
          </marker>
        </defs>
        {/* Subtle grid */}
        <g className="stroke-slate-200/80 dark:stroke-white/[0.06]" strokeWidth="0.75">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`v-${i}`} x1={40 + i * 80} y1="12" x2={40 + i * 80} y2="208" />
          ))}
        </g>
        {/* Client */}
        <rect
          x="24"
          y="86"
          width="108"
          height="48"
          rx="14"
          className="fill-white stroke-slate-300 shadow-sm dark:fill-slate-800 dark:stroke-white/15"
          strokeWidth="1.2"
        />
        <text
          x="78"
          y="108"
          textAnchor="middle"
          className="fill-slate-900 text-[11px] font-semibold dark:fill-white"
        >
          Your client
        </text>
        <text
          x="78"
          y="124"
          textAnchor="middle"
          className="fill-slate-500 text-[9px] dark:fill-slate-400"
        >
          signed tx
        </text>
        {/* Path A */}
        <path
          d="M132 98 C 180 98, 200 44, 248 44 L 300 44"
          fill="none"
          stroke="url(#lf-grad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
        />
        <rect
          x="248"
          y="24"
          width="132"
          height="40"
          rx="12"
          className="fill-cyan-50 stroke-cyan-400/70 dark:fill-cyan-950/50 dark:stroke-cyan-500/35"
          strokeWidth="1.2"
        />
        <text
          x="314"
          y="48"
          textAnchor="middle"
          className="fill-slate-900 text-[10px] font-semibold dark:fill-cyan-50"
        >
          SWQoS (own)
        </text>
        {/* Path B */}
        <path
          d="M132 110 C 190 110, 210 110, 248 110 L 300 110"
          fill="none"
          stroke="url(#lf-grad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          opacity="0.92"
        />
        <rect
          x="248"
          y="90"
          width="132"
          height="40"
          rx="12"
          className="fill-emerald-50 stroke-emerald-400/70 dark:fill-emerald-950/45 dark:stroke-emerald-500/35"
          strokeWidth="1.2"
        />
        <text
          x="314"
          y="114"
          textAnchor="middle"
          className="fill-slate-900 text-[10px] font-semibold dark:fill-emerald-50"
        >
          bloXroute BDN
        </text>
        {/* Path C */}
        <path
          d="M132 122 C 180 122, 200 176, 248 176 L 300 176"
          fill="none"
          stroke="url(#lf-violet)"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          opacity="0.9"
        />
        <rect
          x="248"
          y="156"
          width="132"
          height="40"
          rx="12"
          className="fill-violet-50 stroke-violet-400/70 dark:fill-violet-950/45 dark:stroke-violet-500/35"
          strokeWidth="1.2"
        />
        <text
          x="314"
          y="180"
          textAnchor="middle"
          className="fill-slate-900 text-[10px] font-semibold dark:fill-violet-50"
        >
          Jito Block Engine
        </text>
        {/* Merge to router */}
        <path
          d="M380 44 C 400 70, 400 150, 380 176"
          fill="none"
          stroke="url(#lf-grad)"
          strokeWidth="1.8"
          strokeDasharray="5 6"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M380 110 L 412 110"
          fill="none"
          stroke="url(#lf-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
        />
        <rect
          x="416"
          y="78"
          width="132"
          height="64"
          rx="16"
          className="fill-white stroke-cyan-500/35 dark:fill-slate-900 dark:stroke-cyan-500/30"
          strokeWidth="1.25"
          filter="url(#lf-glow)"
        />
        <text
          x="482"
          y="108"
          textAnchor="middle"
          className="fill-slate-900 text-[12px] font-bold dark:fill-white"
        >
          LandFirst router
        </text>
        <text
          x="482"
          y="128"
          textAnchor="middle"
          className="fill-slate-600 text-[9px] dark:fill-slate-400"
        >
          parallel paths · inclusion odds
        </text>
        <path
          d="M552 110 L 536 110"
          fill="none"
          stroke="url(#lf-grad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
        />
        <text
          x="558"
          y="114"
          className="fill-slate-500 text-[9px] dark:fill-slate-400"
        >
          validators
        </text>
      </svg>
    </figure>
  )
}
