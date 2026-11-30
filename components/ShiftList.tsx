import type { ShiftInfo } from '../types'

export function ShiftList({
  shifts, onSelect,
}: { shifts: ShiftInfo[]; onSelect: (id: string) => void }) {
  return (
    <div className="card !p-0 overflow-hidden">
      <div className="divide-y divide-black/5">
        {shifts.map(s => (
          <button
            key={`${s.machine_id}-${s.shift_id}`}
            onClick={() => onSelect(s.shift_id)}
            className="w-full text-left px-5 py-4 hover:bg-black/5 transition-colors flex items-center justify-between"
          >
            <div>
              <div className="font-medium">{s.shift_id}</div>
              <div className="text-sm text-[#6e6e73]">{s.machine_id}</div>
            </div>
            <div className="text-sm text-[#6e6e73]">{s.product}</div>
          </button>
        ))}
      </div>
    </div>
  )
}