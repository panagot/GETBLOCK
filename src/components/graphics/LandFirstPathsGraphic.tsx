/** Schematic: three parallel submission paths converging on inclusion. */
export function LandFirstPathsGraphic() {
  /** Path ends before label band so stroke + marker paint above rect fill (see paint order below). */
  const laneInX = 262

  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-white p-4 shadow-sm dark:border-white/10 dark:from-slate-900/60 dark:to-slate-950/50 sm:p-6">
      <figcaption className="mb-3 font-mono text-xs font-semibold uppercase tracking-wide text-blue-800 dark:text-cyan-300">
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
          <linearGradient id="lf-grad-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="lf-grad-dark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="lf-violet-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="lf-violet-dark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>
          <filter id="lf-glow-light" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="8" floodColor="#2563eb" floodOpacity="0.12" />
          </filter>
          <filter id="lf-glow-dark" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="8" floodColor="#06b6d4" floodOpacity="0.15" />
          </filter>
          <marker
            id="lf-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" className="fill-blue-600 dark:fill-cyan-400" />
          </marker>
        </defs>
        {/* Subtle grid */}
        <g className="stroke-slate-200/80 dark:stroke-white/[0.06]" strokeWidth="0.75">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`v-${i}`} x1={40 + i * 80} y1="12" x2={40 + i * 80} y2="208" />
          ))}
        </g>
        {/* Client (underlay) */}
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
          className="fill-slate-500 text-[9px] dark:text-slate-400"
        >
          signed tx
        </text>
        {/* Middle lanes — draw fills first so inbound arrows can sit on top in the left gutter */}
        <rect
          x="248"
          y="24"
          width="132"
          height="40"
          rx="12"
          className="fill-blue-50 stroke-blue-400/70 dark:fill-cyan-950/50 dark:stroke-cyan-500/35"
          strokeWidth="1.2"
        />
        <rect
          x="248"
          y="90"
          width="132"
          height="40"
          rx="12"
          className="fill-indigo-50 stroke-indigo-400/70 dark:fill-emerald-950/45 dark:stroke-emerald-500/35"
          strokeWidth="1.2"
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
          y="48"
          textAnchor="middle"
          className="fill-slate-900 text-[10px] font-semibold dark:fill-cyan-50"
        >
          SWQoS (own)
        </text>
        <text
          x="314"
          y="114"
          textAnchor="middle"
          className="fill-slate-900 text-[10px] font-semibold dark:fill-emerald-50"
        >
          bloXroute BDN
        </text>
        <text
          x="314"
          y="180"
          textAnchor="middle"
          className="fill-slate-900 text-[10px] font-semibold dark:fill-violet-50"
        >
          Jito Block Engine
        </text>
        {/* Inbound paths + arrows (after rects → visible on left, tips stop in gutter) */}
        <path
          d={`M132 98 C 175 98, 215 52, ${laneInX} 44`}
          fill="none"
          stroke="url(#lf-grad-light)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#lf-arrow)"
          className="dark:hidden"
        />
        <path
          d={`M132 98 C 175 98, 215 52, ${laneInX} 44`}
          fill="none"
          stroke="url(#lf-grad-dark)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#lf-arrow)"
          className="hidden dark:block"
        />
        <path
          d={`M132 110 L ${laneInX} 110`}
          fill="none"
          stroke="url(#lf-grad-light)"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          opacity="0.92"
          className="dark:hidden"
        />
        <path
          d={`M132 110 L ${laneInX} 110`}
          fill="none"
          stroke="url(#lf-grad-dark)"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          opacity="0.92"
          className="hidden dark:block"
        />
        <path
          d={`M132 122 C 175 122, 215 168, ${laneInX} 176`}
          fill="none"
          stroke="url(#lf-violet-light)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#lf-arrow)"
          opacity="0.9"
          className="dark:hidden"
        />
        <path
          d={`M132 122 C 175 122, 215 168, ${laneInX} 176`}
          fill="none"
          stroke="url(#lf-violet-dark)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#lf-arrow)"
          opacity="0.9"
          className="hidden dark:block"
        />
        {/* Merge to router */}
        <path
          d="M380 44 C 400 70, 400 150, 380 176"
          fill="none"
          stroke="url(#lf-grad-light)"
          strokeWidth="1.8"
          strokeDasharray="5 6"
          strokeLinecap="round"
          opacity="0.45"
          className="dark:hidden"
        />
        <path
          d="M380 44 C 400 70, 400 150, 380 176"
          fill="none"
          stroke="url(#lf-grad-dark)"
          strokeWidth="1.8"
          strokeDasharray="5 6"
          strokeLinecap="round"
          opacity="0.45"
          className="hidden dark:block"
        />
        <path
          d="M380 110 L 412 110"
          fill="none"
          stroke="url(#lf-grad-light)"
          strokeWidth="3"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          className="dark:hidden"
        />
        <path
          d="M380 110 L 412 110"
          fill="none"
          stroke="url(#lf-grad-dark)"
          strokeWidth="3"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          className="hidden dark:block"
        />
        <rect
          x="416"
          y="78"
          width="132"
          height="64"
          rx="16"
          className="fill-white stroke-blue-500/35 dark:hidden"
          strokeWidth="1.25"
          filter="url(#lf-glow-light)"
        />
        <rect
          x="416"
          y="78"
          width="132"
          height="64"
          rx="16"
          className="hidden fill-slate-900 stroke-cyan-500/30 dark:block"
          strokeWidth="1.25"
          filter="url(#lf-glow-dark)"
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
          className="fill-slate-600 text-[9px] dark:text-slate-400"
        >
          parallel paths · inclusion odds
        </text>
        <path
          d="M552 110 L 536 110"
          fill="none"
          stroke="url(#lf-grad-light)"
          strokeWidth="2.8"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          className="dark:hidden"
        />
        <path
          d="M552 110 L 536 110"
          fill="none"
          stroke="url(#lf-grad-dark)"
          strokeWidth="2.8"
          strokeLinecap="round"
          markerEnd="url(#lf-arrow)"
          className="hidden dark:block"
        />
        <text
          x="558"
          y="114"
          className="fill-slate-500 text-[9px] dark:text-slate-400"
        >
          validators
        </text>
      </svg>
    </figure>
  )
}
