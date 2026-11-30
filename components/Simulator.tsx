import { useState } from 'react'
import { api } from '../api'

export function Simulator({ shiftId }: { shiftId: string }) {
  const [simId, setSimId] = useState<string | null>(null)
  const [speed, setSpeed] = useState(1000)
  const [events, setEvents] = useState<any[]>([])
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('')
  const [liveOee, setLiveOee] = useState<any>(null)   // ← НОВОЕ

  async function create() {
    const s = await api.createSim(shiftId, speed)
    setSimId(s.id)
    setProgress(0)
    setEvents([])
    setStatus('created')
    setLiveOee(null)                                  // ← сброс
  }

  async function start() {
    if (!simId) return
    await api.startSim(simId)
    setStatus('running')
    poll()
  }

  async function poll() {
    if (!simId) return
    const s = await api.getSimStatus(simId)
    setProgress(s.progress_pct)
    setStatus(s.status)
    const e = await api.getSimEvents(simId)
    setEvents(e.events)

    // ▼▼▼ НОВОЕ: подтягиваем live OEE ▼▼▼
    try {
      const o = await api.simOeeSoFar(simId)
      setLiveOee(o)
    } catch { /* endpoint может быть недоступен — не падаем */ }
    // ▲▲▲ конец нового блока ▲▲▲

    if (s.status === 'running') setTimeout(poll, 1000)
  }

  async function finalize() {
    if (!simId) return
    const e = await api.getSimEvents(simId, true)
    setEvents(e.events)
    setProgress(100)
    // после финализации тоже обновим OEE
    try {
      const o = await api.simOeeSoFar(simId)
      setLiveOee(o)
    } catch {}
  }

  const total = events
    .filter(e => e.event_type === 'cycle')
    .reduce((s, e) => s + e.payload.produced, 0)

  return (
    <div className="card">
      <h2 className="card-title">Эмулятор</h2>

      {/* Кнопки управления — как было */}
      <div className="flex items-center gap-3 flex-wrap mb-4">
        <label className="text-sm text-[#6e6e73]">Скорость ×</label>
        <input
          type="number"
          value={speed}
          onChange={e => setSpeed(+e.target.value)}
          className="w-24 px-3 py-1.5 rounded-lg border border-black/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/40"
        />
        <button onClick={create} className="btn btn-secondary">Создать</button>
        <button onClick={start} disabled={!simId || status === 'running'} className="btn btn-primary">Старт</button>
        <button onClick={finalize} disabled={!simId} className="btn btn-secondary">В конец</button>
      </div>

      {/* Статус — как было */}
      <div className="text-sm text-[#6e6e73] mb-4">
        Статус: {status || '—'} · Прогресс: {progress.toFixed(1)}% · Выпуск: {total}
      </div>

      {/* ▼▼▼ НОВОЕ: live OEE-карточки ▼▼▼ */}
      {liveOee && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {[
            { label: 'OEE', v: liveOee.oee },
            { label: 'Availability', v: liveOee.availability },
            { label: 'Performance', v: liveOee.performance },
            { label: 'Выпуск', v: liveOee.produced, isCount: true },
          ].map(it => (
            <div key={it.label} className="card !p-3">
              <div className="text-[10px] uppercase tracking-wider text-[#6e6e73] mb-1">
                {it.label}
              </div>
              <div className="text-xl font-semibold">
                {it.isCount ? it.v : `${((it.v as number) * 100).toFixed(1)}%`}
              </div>
            </div>
          ))}
        </div>
      )}
      {/* ▲▲▲ конец нового блока ▲▲▲ */}

      {/* Список событий — как было */}
      <div className="max-h-72 overflow-auto rounded-lg border border-black/5 p-3 font-mono text-xs space-y-1">
        {events.slice(-40).reverse().map((e, i) => (
          <div key={i} className="text-[#6e6e73]">
            {new Date(2026, 10, 1, 8, 0, 0, e.t_sim_s * 1000).toTimeString().slice(0, 5)}
            {' '}{e.event_type === 'state' ? e.payload.state : `cycle #${e.payload.cycle_no}`}
          </div>
        ))}
      </div>
    </div>
  )
}