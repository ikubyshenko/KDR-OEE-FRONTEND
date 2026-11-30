type Seg = {
  record_id: string
  state: string
  start: string
  end: string
  duration_min: number
}

const stateColor: Record<string, string> = {
  RUN: '#34c759',
  STOP: '#ff3b30',
  BREAK: '#c7c7cc',
  NO_SIGNAL: '#ff9500',
}

export function Timeline({
  segments, onSelectStop,
}: { segments: Seg[]; onSelectStop?: (id: string) => void }) {
  const total = segments.reduce((s, x) => s + x.duration_min, 0) || 1
  return (
    <div className="card mb-6">
      <h2 className="card-title">Временная шкала</h2>
      <div className="flex h-9 rounded-lg overflow-hidden bg-[#e5e5ea]">
        {segments.map((s) => (
          <div
            key={s.record_id}
            className="h-full cursor-pointer transition-opacity hover:opacity-80"
            style={{
              width: `${(s.duration_min / total) * 100}%`,
              background: stateColor[s.state] ?? '#c7c7cc',
            }}
            title={`${s.state} ${s.start}–${s.end} (${s.duration_min} мин)`}
            onClick={() => s.state === 'STOP' && onSelectStop?.(s.record_id)}
          />
        ))}
      </div>
      <div className="flex gap-4 mt-3 text-xs text-[#6e6e73]">
        {Object.entries(stateColor).map(([k, v]) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: v }} />
            {k}
          </span>
        ))}
      </div>
    </div>
  )
}