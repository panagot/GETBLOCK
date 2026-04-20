export function PricingTablePanel() {
  return (
    <>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Quick-reference table for blogs and one-pagers. Confirm live quotes with
        GetBlock sales before publishing contract numbers.
      </p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-100/90 font-mono text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-800/80 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">SKU / bundle</th>
              <th className="px-4 py-3 font-medium">From (USD/mo)</th>
              <th className="px-4 py-3 font-medium">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-white/10">
            <tr className="bg-white dark:bg-slate-900/30">
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                Shreds Gateway
              </td>
              <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                ~700
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                Part of StreamFirst stack
              </td>
            </tr>
            <tr className="bg-slate-50/80 dark:bg-slate-900/20">
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                Yellowstone gRPC plugin
              </td>
              <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                ~400
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                25–30ms vs. standard Yellowstone (cited)
              </td>
            </tr>
            <tr className="bg-white dark:bg-slate-900/30">
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                bloXroute WS plugin
              </td>
              <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                ~700
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                BDN priority routing
              </td>
            </tr>
            <tr className="bg-slate-50/80 dark:bg-slate-900/20">
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                MEV Protection (Merkle)
              </td>
              <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                ~50
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                Add-on protection SKU
              </td>
            </tr>
            <tr className="bg-white dark:bg-slate-900/30">
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                StreamFirst add-ons (bundle)
              </td>
              <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                ~1,000
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                Shreds + Yellowstone combined (indicative)
              </td>
            </tr>
            <tr className="bg-cyan-50/60 dark:bg-cyan-950/25">
              <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                TradeFirst full stack
              </td>
              <td className="px-4 py-3 font-mono font-semibold text-cyan-900 dark:text-cyan-200">
                ~4–5k
              </td>
              <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                Managed, sub-slot latency posture
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
        LandFirst multi-path routing: included at no extra fee vs. many
        competitors charging separately—position as TCO, not sticker price alone.
      </p>
    </>
  )
}
