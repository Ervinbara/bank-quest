// `color` reste accepté pour compatibilité, mais toutes les cartes partagent le même style.
export default function StatsCard({ title, value, icon, trend }) {
  const Icon = icon
  return (
    <div className="card finance-animate-in p-4 sm:p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2.5 rounded-lg bg-carnet-band-soft text-carnet-ink shrink-0">
          <Icon className="w-5 h-5" aria-hidden />
        </div>
        {trend != null && (
          <span className={`text-xs font-semibold tabular-nums ${trend >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-slate-600 text-sm font-medium leading-snug mb-1">{title}</p>
      <p className="text-3xl font-black text-slate-900 tabular-nums">{value}</p>
    </div>
  )
}
