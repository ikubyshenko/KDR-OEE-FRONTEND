import type {
  ShiftInfo, OeeResponse, StopInfo, AnalyzeResponse, DecisionResponse,
  DowntimeSummary, SimulationStatus, SimulationEventList,
  CompareRow,
  ProductionPoint,
} from './types'

async function j<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`${res.status} ${res.statusText}: ${text}`)
  }
  return res.json() as Promise<T>
}

export const api = {
  listShifts: () =>
    fetch('/api/shifts').then(r => j<ShiftInfo[]>(r)),

  getOee: (shiftId: string) =>
    fetch(`/api/shifts/${shiftId}/oee`).then(r => j<OeeResponse>(r)),

  listStops: (shiftId: string) =>
    fetch(`/api/shifts/${shiftId}/stops`).then(r => j<StopInfo[]>(r)),

  getDowntime: (shiftId: string) =>
    fetch(`/api/shifts/${shiftId}/downtime-summary`).then(r => j<DowntimeSummary>(r)),

  getTimeline: (shiftId: string) =>
    fetch(`/api/shifts/${shiftId}/timeline`).then(r => r.json()),

  analyzeStop: (stopId: string) =>
    fetch(`/api/stops/${stopId}/analyze`, { method: 'POST' })
      .then(r => j<AnalyzeResponse>(r)),

  decideStop: (stopId: string, category: string, comment?: string) =>
    fetch(`/api/stops/${stopId}/decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category, comment }),
    }).then(r => j<DecisionResponse>(r)),

  createSim: (shiftId: string, speed: number) =>
    fetch('/api/simulations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ shift_id: shiftId, speed }),
    }).then(r => j<SimulationStatus>(r)),

  startSim: (id: string) =>
    fetch(`/api/simulations/${id}/start`, { method: 'POST' })
      .then(r => j<SimulationStatus>(r)),

  stopSim: (id: string) =>
    fetch(`/api/simulations/${id}/stop`, { method: 'POST' })
      .then(r => j<SimulationStatus>(r)),

  getSimStatus: (id: string) =>
    fetch(`/api/simulations/${id}`).then(r => j<SimulationStatus>(r)),

  getSimEvents: (id: string, finalize = false) =>
    fetch(`/api/simulations/${id}/events?finalize=${finalize}`)
      .then(r => j<SimulationEventList>(r)),

  getProductionCurve: (shiftId: string) =>
    fetch(`/api/shifts/${shiftId}/production-curve`).then(r => j<ProductionPoint[]>(r)),

  compareShifts: () =>
    fetch('/api/shifts/compare').then(r => j<CompareRow[]>(r)),

  simOeeSoFar: (id: string) =>
    fetch(`/api/simulations/${id}/oee-so-far`).then(r => r.json()),


}
