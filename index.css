export type ProductionPoint = { t_min: number; produced: number; target_line: number }

export type ShiftInfo = {
  machine_id: string
  shift_id: string
  product: string
}

export type OeeResponse = {
  machine_id: string
  shift_id: string
  product: string
  planned_min: number
  stop_min: number
  run_min: number
  break_min: number
  no_signal_min: number
  produced: number
  rejected: number
  good: number
  target_good: number
  shortfall: number
  availability: number
  performance: number
  quality: number
  oee: number
  quality_scope: string
  coverage_pct: number
  ideal_time_per_unit_s: number
  theoretical_max: number
}

export type StopInfo = {
  stop_id: string
  start: string
  end: string
  duration_min: number
  message: string | null
  note: string | null
  evidence_ids: string[]
}

export type AnalyzeResponse = {
  event_id: string
  suggested_category: string
  explanation: string
  evidence_ids: string[]
  confidence: number | null
  model_version: string | null
  review_status: string
  confirmed_category: string | null
  method: string
}

export type DecisionResponse = {
  stop_id: string
  suggested_category: string
  confirmed_category: string | null
  method: string
  changed: boolean
}

export type DowntimeCategory = {
  category: string
  minutes: number
  stops: string[]
}

export type DowntimeSummary = {
  shift_id: string
  total_min: number
  by_category: DowntimeCategory[]
}

export type SimulationStatus = {
  id: string
  shift_id: string
  machine_id: string
  speed: number
  status: string
  progress_pct: number
  simulated_elapsed_s: number
  total_sim_s: number
  last_event: any
}

export type SimulationEventList = {
  id: string
  events: any[]
  count: number
  simulated_elapsed_s: number
  status: string
}

export type CompareRow = {
  shift_id: string
  machine_id: string
  product: string
  oee: number
  availability: number
  performance: number
  quality: number
}