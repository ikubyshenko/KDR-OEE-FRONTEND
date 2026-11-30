import { useState } from 'react'
import { api } from '../api'
import { auth } from '../auth'

export function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      const r = await api.login(username, password)
      auth.save(r.access_token, r.role, r.username)
      onLogin()
    } catch (err: any) {
      setError(err.message.includes('401') ? 'Неверный логин или пароль' : err.message)
    } finally { setBusy(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5f7]">
      <form onSubmit={submit} className="card w-full max-w-sm">
        <h1 className="text-2xl font-semibold mb-6 text-center">KDR OEE</h1>
        {error && <div className="text-[#ff3b30] text-sm mb-4">{error}</div>}
        <label className="block text-sm text-[#6e6e73] mb-1">Логин</label>
        <input value={username} onChange={e => setUsername(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-black/10 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/40" />
        <label className="block text-sm text-[#6e6e73] mb-1">Пароль</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-black/10 mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/40" />
        <button type="submit" disabled={busy} className="btn btn-primary w-full justify-center">
          {busy ? 'Вход…' : 'Войти'}
        </button>
        <div className="text-xs text-[#6e6e73] mt-4 text-center">
            <div>Author : Ilya Kubyshenko</div>
        </div>
      </form>
    </div>
  )
}