import type { StopInfo } from '../types'

export function StopList({
  stops, selected, onSelect,
}: { stops: StopInfo[]; selected: string | null; onSelect: (id: string) => void }) {
  return (
    <div className="card mb-6">
      <h2 className="card-title">Остановки</h2>
      <div className="divide-y divide-black/5">
        {stops.map((s) => (
          <button
            key={s.stop_id}
            onClick={() => onSelect(s.stop_id)}
            className={`w-full text-left px-3 py-3 -mx-3 rounded-lg transition-colors ${
              selected === s.stop_id ? 'bg-[#0071e3]/10' : 'hover:bg-black/5'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-sm text-[#1d1d1f]">{s.stop_id}</span>
              <span className="text-xs text-[#6e6e73]">{s.start}–{s.end}</span>
            </div>
            <div className="text-sm text-[#6e6e73] truncate">
              {s.duration_min} мин · {s.message || s.note || '—'}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}