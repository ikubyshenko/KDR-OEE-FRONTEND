import { useEffect, useState } from 'react'
import { api } from '../api'
import type { ShiftInfo } from '../types'

export function ShiftsPage({ onOpenShift }: { onOpenShift: (id: string) => void }) {
  const [shifts, setShifts] = useState<ShiftInfo[]>([])
  const [query, setQuery] = useState('')

  useEffect(() => { api.listShifts().then(setShifts).catch(console.error) }, [])

  const filtered = shifts.filter(s =>
    `${s.shift_id} ${s.machine_id} ${s.product}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="px-10 py-10 max-w-6xl">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">Смены</h1>

      <input
        type="search"
        placeholder="Поиск по смене, станку, изделию…"
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="w-full max-w-md px-4 py-2.5 rounded-xl border border-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/40 mb-6"
      />

      <div className="card !p-0 overflow-hidden">
        <div className="divide-y divide-black/5">
          {filtered.map(s => (
            <button
              key={`${s.machine_id}-${s.shift_id}`}
              onClick={() => onOpenShift(s.shift_id)}
              className="w-full text-left px-5 py-4 hover:bg-black/5 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-[#6e6e73] w-10">{s.shift_id}</span>
                <span className="font-medium">{s.machine_id}</span>
                <span className="text-sm text-[#6e6e73]">{s.product}</span>
              </div>
              <span className="text-[#0071e3] text-sm">Открыть →</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}