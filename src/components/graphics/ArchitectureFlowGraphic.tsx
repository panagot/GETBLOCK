/** Linear pipeline graphic for modular execution story. */
export function ArchitectureFlowGraphic() {
  return (
    <div className="space-y-8">
      {/* Wide pipeline — desktop */}
      <svg
        viewBox="0 0 920 168"
        className="hidden w-full max-w-5xl text-slate-800 md:block dark:text-slate-100"
        role="img"
        aria-labelledby="arch-flow-title arch-flow-desc"
      >
        <title id="arch-flow-title">Execution pipeline</title>
        <desc id="arch-flow-desc">
          Flow from your workloads through GetBlock edge services to dedicated
          Solana capacity.
        </desc>
        <defs>
          <linearGradient id="af-arrow-light" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="af-arrow-dark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <filter id="af-card-shadow" x="-8%" y="-20%" width="116%" height="160%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.08" />
          </filter>
          <marker
            id="af-head-light"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="url(#af-arrow-light)" />
          </marker>
          <marker
            id="af-head-dark"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="url(#af-arrow-dark)" />
          </marker>
        </defs>
        <g stroke="currentColor" strokeOpacity="0.1" className="dark:stroke-opacity-15" strokeWidth="1">
          <line x1="32" y1="84" x2="888" y2="84" strokeDasharray="5 10" />
        </g>
        <g fontFamily="var(--font-mono), ui-monospace, monospace" fontSize="11" filter="url(#af-card-shadow)">
          <g>
            <circle cx="52" cy="28" r="11" className="fill-slate-200 dark:fill-slate-700" />
            <text x="52" y="32" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold dark:fill-white">
              1
            </text>
          </g>
          <rect
            x="40"
            y="44"
            width="168"
            height="80"
            rx="16"
            className="fill-white stroke-slate-200 dark:fill-slate-900/85 dark:stroke-white/12"
            strokeWidth="1.25"
          />
          <text x="124" y="76" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-white">
            Your workloads
          </text>
          <text x="124" y="98" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            desks · bots · apps
          </text>
          <line
            x1="216"
            y1="84"
            x2="248"
            y2="84"
            stroke="url(#af-arrow-light)"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#af-head-light)"
            className="dark:hidden"
          />
          <line
            x1="216"
            y1="84"
            x2="248"
            y2="84"
            stroke="url(#af-arrow-dark)"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#af-head-dark)"
            className="hidden dark:block"
          />
          <g>
            <circle cx="272" cy="28" r="11" className="fill-blue-200 dark:fill-cyan-800" />
            <text x="272" y="32" textAnchor="middle" className="fill-blue-950 text-[10px] font-bold dark:fill-cyan-100">
              2
            </text>
          </g>
          <rect
            x="260"
            y="36"
            width="212"
            height="96"
            rx="18"
            className="fill-blue-50 stroke-blue-200/90 dark:fill-cyan-950/45 dark:stroke-cyan-500/30"
            strokeWidth="1.25"
          />
          <text x="366" y="72" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-cyan-50">
            GetBlock edge
          </text>
          <text x="366" y="92" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">
            RPC · WS · routing
          </text>
          <text x="366" y="110" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            observability
          </text>
          <line
            x1="476"
            y1="84"
            x2="508"
            y2="84"
            stroke="url(#af-arrow-light)"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#af-head-light)"
            className="dark:hidden"
          />
          <line
            x1="476"
            y1="84"
            x2="508"
            y2="84"
            stroke="url(#af-arrow-dark)"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#af-head-dark)"
            className="hidden dark:block"
          />
          <g>
            <circle cx="532" cy="28" r="11" className="fill-indigo-200 dark:fill-emerald-900" />
            <text x="532" y="32" textAnchor="middle" className="fill-indigo-950 text-[10px] font-bold dark:fill-emerald-100">
              3
            </text>
          </g>
          <rect
            x="520"
            y="36"
            width="212"
            height="96"
            rx="18"
            className="fill-indigo-50 stroke-indigo-200/90 dark:fill-emerald-950/40 dark:stroke-emerald-500/28"
            strokeWidth="1.25"
          />
          <text x="626" y="72" textAnchor="middle" className="fill-indigo-950 text-[12px] font-semibold dark:fill-emerald-50">
            Dedicated Solana
          </text>
          <text x="626" y="92" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">
            isolated capacity
          </text>
          <text x="626" y="110" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            placement · SLAs
          </text>
          <line
            x1="736"
            y1="84"
            x2="768"
            y2="84"
            stroke="url(#af-arrow-light)"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#af-head-light)"
            className="dark:hidden"
          />
          <line
            x1="736"
            y1="84"
            x2="768"
            y2="84"
            stroke="url(#af-arrow-dark)"
            strokeWidth="3"
            strokeLinecap="round"
            markerEnd="url(#af-head-dark)"
            className="hidden dark:block"
          />
          <g>
            <circle cx="792" cy="28" r="11" className="fill-slate-200 dark:fill-slate-700" />
            <text x="792" y="32" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold dark:fill-white">
              4
            </text>
          </g>
          <rect
            x="780"
            y="44"
            width="168"
            height="80"
            rx="16"
            className="fill-white stroke-slate-200 dark:fill-slate-900/85 dark:stroke-white/12"
            strokeWidth="1.25"
          />
          <text x="864" y="76" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-white">
            Solana network
          </text>
          <text x="864" y="98" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            slots · consensus
          </text>
        </g>
      </svg>

      {/* Stacked pipeline — mobile */}
      <svg
        viewBox="0 0 320 520"
        className="mx-auto w-full max-w-sm md:hidden dark:text-slate-100"
        role="img"
        aria-hidden
      >
        <defs>
          <linearGradient id="af-m-arrow-light" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="af-m-arrow-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <g fontFamily="var(--font-mono), ui-monospace, monospace" fontSize="11">
          <rect
            x="24"
            y="16"
            width="272"
            height="88"
            rx="16"
            className="fill-white stroke-slate-200 dark:fill-slate-900/85 dark:stroke-white/12"
            strokeWidth="1.2"
          />
          <text x="160" y="52" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-white">
            Your workloads
          </text>
          <text x="160" y="76" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            desks · bots · apps
          </text>
          <line
            x1="160"
            y1="112"
            x2="160"
            y2="124"
            stroke="url(#af-m-arrow-light)"
            strokeWidth="3"
            strokeLinecap="round"
            className="dark:hidden"
          />
          <line
            x1="160"
            y1="112"
            x2="160"
            y2="124"
            stroke="url(#af-m-arrow-dark)"
            strokeWidth="3"
            strokeLinecap="round"
            className="hidden dark:block"
          />
          <path d="M160 132 L154 120 L166 120 Z" fill="url(#af-m-arrow-light)" className="dark:hidden" />
          <path d="M160 132 L154 120 L166 120 Z" fill="url(#af-m-arrow-dark)" className="hidden dark:block" />
          <rect
            x="24"
            y="140"
            width="272"
            height="104"
            rx="18"
            className="fill-blue-50 stroke-blue-200/90 dark:fill-cyan-950/45 dark:stroke-cyan-500/30"
            strokeWidth="1.2"
          />
          <text x="160" y="176" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-cyan-50">
            GetBlock edge
          </text>
          <text x="160" y="198" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">
            RPC · WS · routing
          </text>
          <text x="160" y="218" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            observability
          </text>
          <line
            x1="160"
            y1="252"
            x2="160"
            y2="264"
            stroke="url(#af-m-arrow-light)"
            strokeWidth="3"
            strokeLinecap="round"
            className="dark:hidden"
          />
          <line
            x1="160"
            y1="252"
            x2="160"
            y2="264"
            stroke="url(#af-m-arrow-dark)"
            strokeWidth="3"
            strokeLinecap="round"
            className="hidden dark:block"
          />
          <path d="M160 272 L154 260 L166 260 Z" fill="url(#af-m-arrow-light)" className="dark:hidden" />
          <path d="M160 272 L154 260 L166 260 Z" fill="url(#af-m-arrow-dark)" className="hidden dark:block" />
          <rect
            x="24"
            y="280"
            width="272"
            height="104"
            rx="18"
            className="fill-indigo-50 stroke-indigo-200/90 dark:fill-emerald-950/40 dark:stroke-emerald-500/28"
            strokeWidth="1.2"
          />
          <text x="160" y="316" textAnchor="middle" className="fill-indigo-950 text-[12px] font-semibold dark:fill-emerald-50">
            Dedicated Solana
          </text>
          <text x="160" y="338" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">
            isolated capacity
          </text>
          <text x="160" y="358" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            placement · SLAs
          </text>
          <line
            x1="160"
            y1="392"
            x2="160"
            y2="404"
            stroke="url(#af-m-arrow-light)"
            strokeWidth="3"
            strokeLinecap="round"
            className="dark:hidden"
          />
          <line
            x1="160"
            y1="392"
            x2="160"
            y2="404"
            stroke="url(#af-m-arrow-dark)"
            strokeWidth="3"
            strokeLinecap="round"
            className="hidden dark:block"
          />
          <path d="M160 412 L154 400 L166 400 Z" fill="url(#af-m-arrow-light)" className="dark:hidden" />
          <path d="M160 412 L154 400 L166 400 Z" fill="url(#af-m-arrow-dark)" className="hidden dark:block" />
          <rect
            x="24"
            y="420"
            width="272"
            height="88"
            rx="16"
            className="fill-white stroke-slate-200 dark:fill-slate-900/85 dark:stroke-white/12"
            strokeWidth="1.2"
          />
          <text x="160" y="456" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-white">
            Solana network
          </text>
          <text x="160" y="480" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
            slots · consensus
          </text>
        </g>
      </svg>
    </div>
  )
}
