import type { DowntimeCategory } from '../types'

const COLORS: Record<string, string> = {
  'Поломка': '#ff3b30',
  'Переналадка': '#ff9500',
  'Ожидание сырья': '#0071e3',
  'Иное': '#8e8e93',
}

export function DonutChart({ data }: { data: DowntimeCategory[] }) {
  const active = data.filter(c => c.minutes > 0)
  const total = active.reduce((s, c) => s + c.minutes, 0)

  if (total === 0) {
    return (
      <div className="card">
        <h2 className="card-title">Простои</h2>
        <div className="text-[#6e6e73] text-sm py-8 text-center">Нет простоев</div>
      </div>
    )
  }

  const R = 60, C = 2 * Math.PI * R
  let offset = 0

  return (
    <div className="card">
      <h2 className="card-title">Простои по категориям</h2>
      <div className="flex items-center gap-6">
        <svg width="160" height="160" viewBox="0 0 160 160" className="-rotate-90">
          {active.map(c => {
            const frac = c.minutes / total
            const dash = C * frac
            const seg = (
              <circle
                key={c.category}
                cx="80" cy="80" r={R}
                fill="none"
                stroke={COLORS[c.category] ?? '#8e8e93'}
                strokeWidth="22"
                strokeDasharray={`${dash} ${C - dash}`}
                strokeDashoffset={-offset}
              />
            )
            offset += dash
            return seg
          })}
        </svg>
        <div className="space-y-2 flex-1">
          {data.map(c => (
            <div key={c.category} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm"
                  style={{ background: c.minutes > 0 ? (COLORS[c.category] ?? '#8e8e93') : '#e5e5ea' }} />
                {c.category}
              </span>
              <span className="font-mono text-[#6e6e73]">{c.minutes} мин</span>
            </div>
          ))}
          <div className="pt-2 border-t border-black/5 flex justify-between text-sm font-medium">
            <span>Всего</span>
            <span className="font-mono">{total} мин</span>
          </div>
        </div>
      </div>
    </div>
  )
}