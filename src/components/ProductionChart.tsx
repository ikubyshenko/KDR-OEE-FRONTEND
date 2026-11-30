import { useEffect, useState } from 'react'
import { api } from '../api'

type Point = { t_min: number; produced: number; target_line: number }

export function ProductionChart({ shiftId }: { shiftId: string }) {
  const [points, setPoints] = useState<Point[]>([])

  useEffect(() => {
    api.getProductionCurve(shiftId).then(setPoints).catch(console.error)
  }, [shiftId])

  if (points.length === 0) return null

  const W = 600, H = 200, PAD = 30
  const maxX = points[points.length - 1].t_min || 1
  const maxY = Math.max(...points.map(p => p.produced), ...points.map(p => p.target_line)) || 1

  const x = (v: number) => PAD + (v / maxX) * (W - PAD * 2)
  const y = (v: number) => H - PAD - (v / maxY) * (H - PAD * 2)

  const prodPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.t_min)} ${y(p.produced)}`).join(' ')
  const targetPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.t_min)} ${y(p.target_line)}`).join(' ')

  return (
    <div className="card mb-6">
      <h2 className="card-title">Выпуск vs план</h2>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {[0, 0.5, 1].map(f => (
          <line key={f} x1={PAD} x2={W - PAD} y1={y(maxY * f)} y2={y(maxY * f)}
            stroke="#e5e5ea" strokeWidth="1" strokeDasharray="4 4" />
        ))}
        <path d={targetPath} fill="none" stroke="#8e8e93" strokeWidth="2" strokeDasharray="6 4" />
        <path d={prodPath} fill="none" stroke="#0071e3" strokeWidth="2.5" />
        <text x={W - PAD} y={y(maxY * 1) - 6} textAnchor="end"
          className="fill-[#8e8e93]" style={{ fontSize: 11 }}>план</text>
        <text x={W - PAD} y={y(points[points.length - 1].produced) - 8} textAnchor="end"
          className="fill-[#0071e3]" style={{ fontSize: 11 }}>факт</text>
      </svg>
      <div className="flex gap-4 text-xs text-[#6e6e73] mt-2">
        <span>— факт: {points[points.length - 1].produced} шт</span>
        <span className="text-[#8e8e93]">-- план: {Math.round(points[points.length - 1].target_line)} шт</span>
      </div>
    </div>
  )
}