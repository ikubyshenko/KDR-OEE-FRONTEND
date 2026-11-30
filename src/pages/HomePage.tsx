import { useEffect, useState } from 'react'
import { api } from '../api'
import type { ShiftInfo } from '../types'
import { CompareChart } from '../components/CompareChart'   // ← НОВОЕ

type Props = {
  onOpenShift: (shiftId: string) => void
  onOpenShifts: () => void
}

export function HomePage({ onOpenShift, onOpenShifts }: Props) {
  const [shifts, setShifts] = useState<ShiftInfo[]>([])

  useEffect(() => {
    api.listShifts().then(setShifts).catch(console.error)
  }, [])

  return (
    <div className="px-10 py-10 max-w-6xl">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Обзор</h1>
      <p className="text-[#6e6e73] mb-10">Анализ эффективности термопластавтоматов</p>

      {/* Быстрые карточки — как было */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="card">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
            Доступно смен
          </div>
          <div className="text-4xl font-semibold">{shifts.length}</div>
          <div className="text-sm text-[#6e6e73] mt-2">S01–S10, два станка</div>
        </div>
        <div className="card">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
            Эталон OEE S01
          </div>
          <div className="text-4xl font-semibold text-[#34c759]">76%</div>
          <div className="text-sm text-[#6e6e73] mt-2">Availability 88.89% · Performance 90%</div>
        </div>
        <div className="card">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
            Тесты
          </div>
          <div className="text-4xl font-semibold">30</div>
          <div className="text-sm text-[#6e6e73] mt-2">ML, OEE, API, решения, эмулятор</div>
        </div>
      </div>

      {/* ▼▼▼ НОВОЕ: сравнение смен ▼▼▼ */}
      <CompareChart />
      {/* ▲▲▲ конец нового блока ▲▲▲ */}

      {/* Быстрый доступ к сменам — как было */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Смены</h2>
        <button onClick={onOpenShifts} className="text-sm text-[#0071e3] hover:underline">
          Показать все →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {shifts.slice(0, 6).map(s => (
          <button
            key={s.shift_id}
            onClick={() => onOpenShift(s.shift_id)}
            className="card text-left hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-sm text-[#6e6e73]">{s.shift_id}</span>
              <span className="text-xs text-[#6e6e73]">{s.machine_id}</span>
            </div>
            <div className="text-lg font-semibold">{s.product}</div>
          </button>
        ))}
      </div>
    </div>
  )
}