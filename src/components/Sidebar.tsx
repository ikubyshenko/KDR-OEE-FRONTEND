import { auth } from '../auth'

type Page = 'home' | 'shifts' | 'simulator' | 'users'

type Props = {
  page: Page
  onNavigate: (p: Page) => void
}

const items: { id: Page; label: string; icon: string; adminOnly?: boolean }[] = [
  { id: 'home', label: 'Главная', icon: '' },
  { id: 'shifts', label: 'Смены', icon: '' },
  { id: 'simulator', label: 'Эмулятор', icon: '' },
  { id: 'users', label: 'Пользователи', icon: '', adminOnly: true },
]

export function Sidebar({ page, onNavigate }: Props) {
  const isAdmin = auth.getRole() === 'admin'
  const visible = items.filter(i => !i.adminOnly || isAdmin)

  return (
    <aside className="w-56 shrink-0 bg-[#1d1d1f] text-[#f5f5f7] flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-white/10">
        <div className="text-[15px] font-semibold tracking-tight">KDR OEE</div>
        <div className="text-[11px] text-white/50 mt-0.5">TPA Analytics</div>
      </div>

      <nav className="flex-1 py-3">
        {visible.map(it => (
          <button key={it.id} onClick={() => onNavigate(it.id)}
            className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${
              page === it.id ? 'bg-white/10 text-white font-medium' : 'text-white/70 hover:bg-white/5 hover:text-white'
            }`}>
            <span className="w-4 text-center opacity-80">{it.icon}</span>
            <span>{it.label}</span>
          </button>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-white/10">
        <div className="text-xs text-white/50 mb-2">
          {auth.getUser()} · {auth.getRole()}
        </div>
        <button onClick={() => { auth.clear(); window.location.reload() }}
          className="text-xs text-white/70 hover:text-white">Выйти</button>
      </div>
    </aside>
  )
}