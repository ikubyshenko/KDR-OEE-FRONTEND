import type {
  ShiftInfo, OeeResponse, StopInfo, AnalyzeResponse, DecisionResponse,
  DowntimeSummary, SimulationStatus, SimulationEventList,
  ProductionPoint, CompareRow,
} from './types'
import { auth } from './auth'

function f(input: RequestInfo, init?: RequestInit): Promise<Response> {
  const token = auth.getToken()
  const headers = new Headers(init?.headers)
  if (token) headers.set('Authorization', `Bearer ${token}`)
  return fetch(input, { ...init, headers })
}

async function j<T>(res: Response): Promise<T> {
  if (res.status === 401) {
    auth.clear()
    window.location.href = '/login'
    throw new Error('Unauthorized')
  }
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`${res.status} ${res.statusText}: ${text}`)
  }
  return res.json() as Promise<T>
}

export const api = {
  login: (username: string, password: string) => {
    const form = new URLSearchParams()
    form.append('username', username)
    form.append('password', password)
    return fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
    }).then(r => j<{ access_token: string; role: string; username: string }>(r))
  },

  listUsers: () => f('/api/users').then(r => j<{ username: string; role: string }[]>(r)),
  createUser: (username: string, password: string, role: string) =>
    f('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, role }),
    }).then(r => j<{ username: string; role: string }>(r)),
  deleteUser: (username: string) =>
    f(`/api/users/${username}`, { method: 'DELETE' }),

  listShifts: () => f('/api/shifts').then(r => j<ShiftInfo[]>(r)),
  getOee: (shiftId: string) => f(`/api/shifts/${shiftId}/oee`).then(r => j<OeeResponse>(r)),
  listStops: (shiftId: string) => f(`/api/shifts/${shiftId}/stops`).then(r => j<StopInfo[]>(r)),
  getDowntime: (shiftId: string) => f(`/api/shifts/${shiftId}/downtime-summary`).then(r => j<DowntimeSummary>(r)),
  getTimeline: (shiftId: string) => f(`/api/shifts/${shiftId}/timeline`).then(r => r.json()),
  getProductionCurve: (shiftId: string) =>
    f(`/api/shifts/${shiftId}/production-curve`).then(r => j<ProductionPoint[]>(r)),
  compareShifts: () => f('/api/shifts/compare').then(r => j<CompareRow[]>(r)),

  analyzeStop: (stopId: string) =>
    f(`/api/stops/${stopId}/analyze`, { method: 'POST' }).then(r => j<AnalyzeResponse>(r)),
  decideStop: (stopId: string, category: string, comment?: string) =>
    f(`/api/stops/${stopId}/decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category, comment }),
    }).then(r => j<DecisionResponse>(r)),

  createSim: (shiftId: string, speed: number) =>
    f('/api/simulations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ shift_id: shiftId, speed }),
    }).then(r => j<SimulationStatus>(r)),
  startSim: (id: string) => f(`/api/simulations/${id}/start`, { method: 'POST' }).then(r => j<SimulationStatus>(r)),
  stopSim: (id: string) => f(`/api/simulations/${id}/stop`, { method: 'POST' }).then(r => j<SimulationStatus>(r)),
  getSimStatus: (id: string) => f(`/api/simulations/${id}`).then(r => j<SimulationStatus>(r)),
  getSimEvents: (id: string, finalize = false) =>
    f(`/api/simulations/${id}/events?finalize=${finalize}`).then(r => j<SimulationEventList>(r)),
  simOeeSoFar: (id: string) => f(`/api/simulations/${id}/oee-so-far`).then(r => r.json()),
}