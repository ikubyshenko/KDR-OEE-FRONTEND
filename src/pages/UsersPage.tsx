import { useEffect, useState } from 'react'
import { api } from '../api'

type User = { username: string; role: string }

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('master')
  const [err, setErr] = useState('')

  async function reload() {
    try { setUsers(await api.listUsers()) } catch (e: any) { setErr(e.message) }
  }
  useEffect(() => { reload() }, [])

  async function create() {
    setErr('')
    try {
      await api.createUser(username, password, role)
      setUsername(''); setPassword(''); setRole('master')
      reload()
    } catch (e: any) { setErr(e.message) }
  }

  async function remove(name: string) {
    setErr('')
    try { await api.deleteUser(name); reload() } catch (e: any) { setErr(e.message) }
  }

  return (
    <div className="px-10 py-10 max-w-4xl">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">Пользователи</h1>
      {err && <div className="card text-[#ff3b30] mb-4">{err}</div>}

      {/* Создание */}
      <div className="card mb-6">
        <h2 className="card-title">Добавить</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="username"
            className="px-3 py-2 rounded-lg border border-black/10 text-sm" />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="password"
            className="px-3 py-2 rounded-lg border border-black/10 text-sm" />
          <select value={role} onChange={e => setRole(e.target.value)}
            className="px-3 py-2 rounded-lg border border-black/10 text-sm">
            <option value="master">master</option>
            <option value="admin">admin</option>
          </select>
          <button onClick={create} className="btn btn-primary justify-center">Добавить</button>
        </div>
      </div>

      {/* Список */}
      <div className="card !p-0 overflow-hidden">
        <div className="divide-y divide-black/5">
          {users.map(u => (
            <div key={u.username} className="px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="font-medium">{u.username}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  u.role === 'admin' ? 'bg-[#0071e3]/10 text-[#005bb5]' : 'bg-black/5 text-[#6e6e73]'
                }`}>{u.role}</span>
              </div>
              <button onClick={() => remove(u.username)}
                className="text-sm text-[#ff3b30] hover:underline">Удалить</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}