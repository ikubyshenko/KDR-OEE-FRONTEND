import { useState } from 'react'
import { api } from '../api'
import { Simulator } from '../components/Simulator'
import type { ShiftInfo } from '../types'

export function SimulatorPage() {
  const [shifts, setShifts] = useState<ShiftInfo[]>([])
  const [shiftId, setShiftId] = useState('S01')

  useState(() => { api.listShifts().then(setShifts).catch(console.error) })

  return (
    <div className="px-10 py-10 max-w-4xl">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Эмулятор</h1>
      <p className="text-[#6e6e73] mb-6">Ускоренное воспроизведение смены с потоком событий</p>

      <div className="mb-4 flex items-center gap-3">
        <label className="text-sm text-[#6e6e73]">Смена:</label>
        <select
          value={shiftId}
          onChange={e => setShiftId(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/40"
        >
          {shifts.map(s => (
            <option key={s.shift_id} value={s.shift_id}>
              {s.shift_id} — {s.machine_id} ({s.product})
            </option>
          ))}
        </select>
      </div>

      <Simulator shiftId={shiftId} />
    </div>
  )
}