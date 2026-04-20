/**
 * Illustrative latency distribution curves — not measured data.
 * Dedicated profile shown tighter than shared (conceptual).
 */
export function TailDistributionGraphic() {
  return (
    <figure className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white via-slate-50/90 to-white p-5 shadow-sm dark:border-white/10 dark:from-slate-900/70 dark:via-slate-950/50 dark:to-slate-900/40">
      <figcaption className="font-mono text-xs font-medium uppercase tracking-wide text-blue-800 dark:text-cyan-300">
        Illustrative latency spread (example only)
      </figcaption>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
        Curves are schematic; measure in your own environment before buying.
      </p>
      <div className="mt-3 flex flex-wrap gap-4 text-[10px]">
        <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
          <span className="size-2.5 rounded-sm bg-blue-600 shadow-sm shadow-blue-600/25 dark:bg-cyan-500 dark:shadow-cyan-500/30" aria-hidden />
          Dedicated (example)
        </span>
        <span className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <span className="size-2.5 rounded-sm bg-slate-400 dark:bg-slate-500" aria-hidden />
          Shared pool (example)
        </span>
      </div>
      <svg
        viewBox="0 0 440 220"
        className="mt-3 w-full"
        role="img"
        aria-label="Schematic chart: dedicated endpoint curve is tighter than shared pool"
      >
        <defs>
          <linearGradient id="td-dedicated-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(37 99 235)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="rgb(37 99 235)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="td-dedicated-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(6 182 212)" stopOpacity="0.42" />
            <stop offset="100%" stopColor="rgb(6 182 212)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="td-shared" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(100 116 139)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="rgb(100 116 139)" stopOpacity="0" />
          </linearGradient>
          <pattern id="td-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M40 0H0V40"
              fill="none"
              className="stroke-slate-200/60 dark:stroke-slate-700/50"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect
          x="28"
          y="8"
          width="384"
          height="184"
          rx="12"
          fill="url(#td-grid)"
          className="stroke-slate-200/70 dark:stroke-white/8"
          strokeWidth="1"
        />
        <g transform="translate(40 16)">
          <line
            x1="0"
            y1="172"
            x2="360"
            y2="172"
            className="stroke-slate-300 dark:stroke-slate-600"
            strokeWidth="1.25"
          />
          <line
            x1="0"
            y1="8"
            x2="0"
            y2="172"
            className="stroke-slate-300 dark:stroke-slate-600"
            strokeWidth="1.25"
          />
          {/* Median guides (schematic) */}
          <line
            x1="200"
            y1="8"
            x2="200"
            y2="172"
            className="stroke-blue-500/20 dark:stroke-cyan-400/20"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <line
            x1="120"
            y1="8"
            x2="120"
            y2="172"
            className="stroke-slate-400/25 dark:stroke-slate-500/20"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <path
            d="M0 167 C60 162 120 24 180 22 C240 20 300 152 360 160 L360 172 L0 172 Z"
            fill="url(#td-shared)"
          />
          <path
            d="M0 167 C60 162 120 24 180 22 C240 20 300 152 360 160"
            fill="none"
            className="stroke-slate-500 dark:stroke-slate-400"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M0 170 C80 164 140 94 200 82 C260 70 320 122 360 130 L360 172 L0 172 Z"
            fill="url(#td-dedicated-light)"
            className="dark:hidden"
          />
          <path
            d="M0 170 C80 164 140 94 200 82 C260 70 320 122 360 130 L360 172 L0 172 Z"
            fill="url(#td-dedicated-dark)"
            className="hidden dark:block"
          />
          <path
            d="M0 170 C80 164 140 94 200 82 C260 70 320 122 360 130"
            fill="none"
            strokeWidth="2.6"
            strokeLinejoin="round"
            className="stroke-blue-600 dark:stroke-cyan-400"
          />
          <text
            x="0"
            y="196"
            className="fill-slate-500 font-mono text-[9px] dark:fill-slate-500"
          >
            Faster typical response →
          </text>
          <text
            x="232"
            y="196"
            className="fill-slate-500 font-mono text-[9px] dark:fill-slate-500"
          >
            → Heavier tail risk
          </text>
        </g>
      </svg>
    </figure>
  )
}
