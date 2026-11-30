import { ShiftScreen } from '../components/ShiftScreen'

export function ShiftPage({ shiftId, onBack }: { shiftId: string; onBack: () => void }) {
  return (
    <div className="px-10 py-8 max-w-6xl">
      <button onClick={onBack} className="text-sm text-[#0071e3] hover:underline mb-4">
        ← Все смены
      </button>
      <ShiftScreen shiftId={shiftId} />
    </div>
  )
}