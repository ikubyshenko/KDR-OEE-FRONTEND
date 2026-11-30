type Page = 'home' | 'shifts' | 'simulator'

type Props = {
  page: Page
  onNavigate: (p: Page) => void
}

const items: { id: Page; label: string; icon: string }[] = [
  { id: 'home', label: 'Главная', icon: '⌂' },
  { id: 'shifts', label: 'Смены', icon: '▤' },
  { id: 'simulator', label: 'Эмулятор', icon: '▶' },
]

export function Sidebar({ page, onNavigate }: Props) {
  return (
    <aside className="w-56 shrink-0 bg-[#1d1d1f] text-[#f5f5f7] flex flex-col h-screen sticky top-0">
      {/* Лого */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="text-[15px] font-semibold tracking-tight">KDR OEE</div>
        <div className="text-[11px] text-white/50 mt-0.5">TPA Analytics</div>
      </div>

      {/* Навигация */}
      <nav className="flex-1 py-3">
        {items.map(it => (
          <button
            key={it.id}
            onClick={() => onNavigate(it.id)}
            className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${
              page === it.id
                ? 'bg-white/10 text-white font-medium'
                : 'text-white/70 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className="w-4 text-center opacity-80">{it.icon}</span>
            <span>{it.label}</span>
          </button>
        ))}
      </nav>

      {/* Футер */}
      <div className="px-5 py-4 border-t border-white/10 text-[11px] text-white/40">
        KDR Hackathon · v0.2
      </div>
    </aside>
  )
}