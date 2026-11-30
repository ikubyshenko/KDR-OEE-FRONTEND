import { useState } from 'react'
import { auth } from './auth'
import { LoginPage } from './pages/LoginPage'
import { Sidebar } from './components/Sidebar'
import { HomePage } from './pages/HomePage'
import { ShiftsPage } from './pages/ShiftsPage'
import { ShiftPage } from './pages/ShiftPage'
import { SimulatorPage } from './pages/SimulatorPage'
import { UsersPage } from './pages/UsersPage'

type Page = 'home' | 'shifts' | 'simulator' | 'users'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(auth.isAuthenticated())
  const [page, setPage] = useState<Page>('home')
  const [activeShift, setActiveShift] = useState<string | null>(null)

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />
  }

  function navigate(p: Page) {
    setPage(p)
    setActiveShift(null)
  }

  function openShift(id: string) {
    setActiveShift(id)
    setPage('shifts')
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar page={page} onNavigate={navigate} />
      <main className="flex-1 overflow-x-hidden">
        {page === 'home' && <HomePage onOpenShift={openShift} onOpenShifts={() => navigate('shifts')} />}
        {page === 'shifts' && (
          activeShift
            ? <ShiftPage shiftId={activeShift} onBack={() => setActiveShift(null)} />
            : <ShiftsPage onOpenShift={setActiveShift} />
        )}
        {page === 'simulator' && <SimulatorPage />}
        {page === 'users' && <UsersPage />}
      </main>
    </div>
  )
}