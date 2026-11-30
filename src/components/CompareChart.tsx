import { useEffect, useState } from 'react'
import { api } from '../api'
import type { CompareRow } from '../types'

export function CompareChart() {
  const [rows, setRows] = useState<CompareRow[]>([])

  useEffect(() => {
    api.compareShifts().then(setRows).catch(console.error)
  }, [])

  if (rows.length === 0) return null

  const max = Math.max(...rows.map(r => r.oee), 0.01)
  return (
    <div className="card mb-6">
      <h2 className="card-title">OEE по сменам</h2>
      <div className="flex items-end gap-2 h-40">
        {rows.map(r => {
          const h = (r.oee / max) * 100
          const color = r.oee >= 0.8 ? '#34c759' : r.oee >= 0.6 ? '#ff9500' : '#ff3b30'
          return (
            <div key={r.shift_id} className="flex-1 flex flex-col items-center gap-1">
              <div className="text-xs font-mono text-[#6e6e73]">{(r.oee * 100).toFixed(0)}%</div>
              <div className="w-full rounded-t-md transition-all"
                style={{ height: `${h}%`, background: color, minHeight: 4 }} />
              <div className="text-[10px] text-[#6e6e73]">{r.shift_id}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}