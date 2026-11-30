export function OeeGauge({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(1, value))
  const R = 70, C = Math.PI * R // полукруг
  const filled = C * pct
  const color = pct >= 0.8 ? '#34c759' : pct >= 0.6 ? '#ff9500' : '#ff3b30'

  return (
    <div className="card flex flex-col items-center">
      <h2 className="card-title self-start">OEE</h2>
      <svg width="180" height="110" viewBox="0 0 180 110">
        <path
          d={`M 20 100 A ${R} ${R} 0 0 1 160 100`}
          fill="none" stroke="#e5e5ea" strokeWidth="16" strokeLinecap="round"
        />
        <path
          d={`M 20 100 A ${R} ${R} 0 0 1 160 100`}
          fill="none" stroke={color} strokeWidth="16" strokeLinecap="round"
          strokeDasharray={`${filled} ${C}`}
        />
        <text x="90" y="80" textAnchor="middle"
          className="fill-[#1d1d1f] font-semibold" style={{ fontSize: 28 }}>
          {(pct * 100).toFixed(0)}%
        </text>
      </svg>
    </div>
  )
}