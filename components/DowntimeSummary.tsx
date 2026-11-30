import type { DowntimeSummary } from '../types'

export function DowntimeSummaryCard({ data }: { data: DowntimeSummary }) {
  const max = Math.max(...data.by_category.map(c => c.minutes), 1)
  return (
    <div className="card mb-6">
      <h2 className="card-title">Простои по категориям</h2>
      <div className="space-y-3">
        {data.by_category.map(c => (
          <div key={c.category}>
            <div className="flex justify-between text-sm mb-1">
              <span>{c.category}</span>
              <span className="font-mono text-[#6e6e73]">{c.minutes} мин</span>
            </div>
            <div className="h-2 rounded-full bg-[#e5e5ea] overflow-hidden">
              <div className="h-full rounded-full transition-all"
                style={{ width: `${(c.minutes / max) * 100}%`, background: c.minutes > 0 ? '#0071e3' : 'transparent' }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-[#6e6e73]">Всего: {data.total_min} мин</div>
    </div>
  )
}