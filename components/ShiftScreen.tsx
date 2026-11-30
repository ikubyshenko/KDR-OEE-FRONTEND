import { useEffect, useState } from 'react'
import { api } from '../api'
import type { OeeResponse, StopInfo, DowntimeSummary } from '../types'
import { KpiCards } from './KpiCards'
import { Timeline } from './Timeline'
import { StopList } from './StopList'
import { StopDetail } from './StopDetail'
import { DowntimeSummaryCard } from './DowntimeSummary'
import { ProductionChart } from './ProductionChart'
import { DonutChart } from './DonutChart'
import { OeeGauge } from './OeeGauge'

type Seg = {
  record_id: string
  state: string
  start: string
  end: string
  duration_min: number
}

export function ShiftScreen({ shiftId }: { shiftId: string }) {
  const [oee, setOee] = useState<OeeResponse | null>(null)
  const [stops, setStops] = useState<StopInfo[]>([])
  const [summary, setSummary] = useState<DowntimeSummary | null>(null)
  const [timeline, setTimeline] = useState<Seg[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  async function reload() {
    try {
      const [o, s, d, t] = await Promise.all([
        api.getOee(shiftId),
        api.listStops(shiftId),
        api.getDowntime(shiftId),
        api.getTimeline(shiftId),
      ])
      setOee(o); setStops(s); setSummary(d); setTimeline(t)
      setErr(null)
    } catch (e: any) { setErr(e.message) }
  }

  useEffect(() => { reload() }, [shiftId])

  const selectedStop = stops.find(s => s.stop_id === selected) || null

  if (err) return <div className="card text-[#ff3b30]">{err}</div>
  if (!oee) return <div className="text-[#6e6e73]">Загрузка…</div>

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">
        {oee.machine_id} / {oee.shift_id} — {oee.product}
      </h1>
      <KpiCards data={oee} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <OeeGauge value={oee.oee} />
            {summary && <DonutChart data={summary.by_category} />}
      </div>
        <ProductionChart shiftId={shiftId} />
      <Timeline segments={timeline} onSelectStop={id => setSelected(id)} />
      <Timeline segments={timeline} onSelectStop={id => setSelected(id)} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <StopList stops={stops} selected={selected} onSelect={setSelected} />
        </div>
        <div className="text-xs text-[#6e6e73] mt-2">
                Теоретический максимум: {oee.theoretical_max} шт
        </div>
        <div>
          {selectedStop
            ? <StopDetail stop={selectedStop} onDecided={reload} />
            : <div className="card text-[#6e6e73]">Выберите остановку</div>}
          {summary && <DowntimeSummaryCard data={summary} />}
        </div>
      </div>
    </>
  )
}