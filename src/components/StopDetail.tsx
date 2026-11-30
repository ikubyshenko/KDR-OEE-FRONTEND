import { useEffect, useState } from 'react'
import { api } from '../api'
import type { StopInfo, AnalyzeResponse } from '../types'

const CATEGORIES = ['Поломка', 'Переналадка', 'Ожидание сырья', 'Иное']

const catColor: Record<string, string> = {
  'Поломка': 'bg-[#ff3b30]/10 text-[#c41e1a]',
  'Переналадка': 'bg-[#ff9500]/10 text-[#b26a00]',
  'Ожидание сырья': 'bg-[#0071e3]/10 text-[#005bb5]',
  'Иное': 'bg-black/5 text-[#6e6e73]',
}

export function StopDetail({
  stop, onDecided,
}: { stop: StopInfo; onDecided: () => void }) {
  const [analysis, setAnalysis] = useState<AnalyzeResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [chosen, setChosen] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => { setAnalysis(null); setChosen('') }, [stop.stop_id])

  async function runAnalysis() {
    setLoading(true)
    try {
      const r = await api.analyzeStop(stop.stop_id)
      setAnalysis(r); setChosen(r.suggested_category)
    } finally { setLoading(false) }
  }

  async function submitDecision() {
    if (!chosen) return
    setBusy(true)
    try {
      await api.decideStop(stop.stop_id, chosen)
      setAnalysis(null); onDecided()
    } finally { setBusy(false) }
  }

  return (
    <div className="card mb-6">
      <h2 className="card-title">Остановка {stop.stop_id}</h2>
      <div className="space-y-2 text-sm">
        <div><span className="text-[#6e6e73]">Интервал:</span> <span className="font-mono">{stop.start} – {stop.end} ({stop.duration_min} мин)</span></div>
        <div><span className="text-[#6e6e73]">Сообщение:</span> {stop.message || '—'}</div>
        <div><span className="text-[#6e6e73]">Заметка:</span> {stop.note || '—'}</div>
        <div><span className="text-[#6e6e73]">Свидетельства:</span> <span className="font-mono text-xs">{stop.evidence_ids.join(', ') || '—'}</span></div>
      </div>
      <div className="mt-4">
        <button onClick={runAnalysis} disabled={loading} className="btn btn-primary">
          {loading ? 'Анализ…' : 'Запустить AI-анализ'}
        </button>
      </div>
      {analysis && (
        <div className="mt-5 pt-5 border-t border-black/5">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${catColor[analysis.suggested_category] ?? catColor['Иное']}`}>
              {analysis.suggested_category}
            </span>
            <span className="text-xs text-[#6e6e73]">
              {analysis.confidence != null ? `conf ${analysis.confidence}` : 'conf —'} · {analysis.method}
            </span>
          </div>
          <p className="text-sm text-[#6e6e73] mb-4">{analysis.explanation}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <label className="text-sm text-[#6e6e73]">Категория:</label>
            <select value={chosen} onChange={e => setChosen(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/40">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button onClick={submitDecision} disabled={busy || !chosen} className="btn btn-primary">
              {busy ? 'Сохранение…' : 'Подтвердить'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}