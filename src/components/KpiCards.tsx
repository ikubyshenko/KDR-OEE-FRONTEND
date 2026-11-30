import type { OeeResponse } from '../types'

function pct(x: number) {
  return `${(x * 100).toFixed(1)}%`
}

function color(v: number) {
  if (v >= 0.8) return 'text-[#34c759]'
  if (v >= 0.6) return 'text-[#ff9500]'
  return 'text-[#ff3b30]'
}

export function KpiCards({ data }: { data: OeeResponse }) {
  const items = [
    { label: 'OEE', value: pct(data.oee), big: true, cls: color(data.oee) },
    { label: 'Availability', value: pct(data.availability) },
    { label: 'Performance', value: pct(data.performance) },
    { label: 'Quality', value: pct(data.quality) },
    { label: 'План годных', value: data.target_good },
    { label: 'Годный выпуск', value: data.good },
    { label: 'Недовыпуск', value: data.shortfall, cls: data.shortfall > 0 ? 'text-[#ff3b30]' : 'text-[#34c759]' },
    { label: 'Брак', value: data.rejected },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {items.map((it) => (
        <div key={it.label} className="card !p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-1">
            {it.label}
          </div>
          <div className={`font-semibold ${it.big ? 'text-3xl' : 'text-2xl'} ${it.cls ?? 'text-[#1d1d1f]'}`}>
            {it.value}
          </div>
        </div>
      ))}
    </div>
  )
}