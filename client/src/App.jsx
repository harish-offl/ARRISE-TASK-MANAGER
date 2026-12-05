import { useState, useEffect, useCallback } from 'react'

// One-time migration: clear old sample data so user starts fresh
if (!localStorage.getItem('arrise_v2_clean')) {
  const keys = ['leads','clients','projects','tasks','invoices','payments','revenue','expenses','todos','team','notifications']
  keys.forEach(k => localStorage.removeItem('arrise_biz_' + k))
  localStorage.setItem('arrise_v2_clean', '1')
}
import { AnimatePresence, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import AuthPage from './pages/AuthPage'
import LandingPage from './pages/LandingPage'
import TopBar from './components/TopBar'
import GuidedTour from './components/GuidedTour'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Clients from './pages/Clients'
import Projects from './pages/Projects'
import Tasks from './pages/Tasks'
import Todos from './pages/Todos'
import Invoices from './pages/Invoices'
import Payments from './pages/Payments'
import Revenue from './pages/Revenue'
import Expenses from './pages/Expenses'
import Team from './pages/Team'
import Reports from './pages/Reports'
import CalendarView from './pages/CalendarView'
import Documents from './pages/Documents'
import Settings from './pages/Settings'

const THEME_OPTIONS = ['light', 'dark', 'system']

function getThemeStorageKey(user) {
  const identifier = user?.id || user?.email
  return identifier ? `arrise_theme_${encodeURIComponent(identifier)}` : null
}

function readThemePreference(user) {
  const key = getThemeStorageKey(user)
  if (!key) return 'system'
  const saved = localStorage.getItem(key)
  if (THEME_OPTIONS.includes(saved)) return saved

  const legacy = localStorage.getItem('arrise_theme')
  if (legacy === 'dark' || legacy === 'light') {
    localStorage.setItem(key, legacy)
    localStorage.removeItem('arrise_theme')
    return legacy
  }
  return 'system'
}

function readInitialThemeSelection() {
  try {
    const session = JSON.parse(localStorage.getItem('arrise_auth') || 'null')
    const user = session?.user
    return {
      userId: user?.id || user?.email || null,
      preference: readThemePreference(user),
    }
  } catch {
    return { userId: null, preference: 'system' }
  }
}

const PAGES = {
  dashboard: Dashboard,
  team: Team,
  leads: Leads, clients: Clients, projects: Projects,
  tasks: Tasks, todos: Todos, invoices: Invoices, payments: Payments,
  revenue: Revenue, expenses: Expenses, reports: Reports,
  calendar: CalendarView, documents: Documents, settings: Settings
}

function AppInner() {
  const { user, loading } = useAuth()
  const [authMode, setAuthMode] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [tourOpen, setTourOpen] = useState(false)
  const [themeSelection, setThemeSelection] = useState(readInitialThemeSelection)
  const [systemDark, setSystemDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
  const userId = user?.id || user?.email || null
  const themePreference = userId && themeSelection.userId !== userId
    ? readThemePreference(user)
    : themeSelection.preference
  const dark = themePreference === 'dark' || (themePreference === 'system' && systemDark)

  useEffect(() => {
    if (user) {
      setPage('dashboard')
      setThemeSelection({ userId, preference: readThemePreference(user) })
    }
  }, [userId])

  useEffect(() => {
    if (!userId) return
    const tourKey = `arrise_tour_seen_${encodeURIComponent(userId)}`
    if (localStorage.getItem(tourKey) !== '1') setTourOpen(true)
  }, [userId])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const updateSystemTheme = event => setSystemDark(event.matches)
    media.addEventListener('change', updateSystemTheme)
    return () => media.removeEventListener('change', updateSystemTheme)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.classList.toggle('dark', dark)
    document.body.classList.toggle('dark', dark)
    const key = getThemeStorageKey(user)
    if (key) localStorage.setItem(key, themePreference)
  }, [dark, themePreference, user?.id])

  const handleQuickCreate = useCallback(({ page: p }) => {
    setPage(p)
  }, [])
  const handleThemeChange = useCallback(preference => {
    setThemeSelection({ userId, preference })
  }, [userId])
  const closeTour = useCallback(() => {
    if (userId) {
      localStorage.setItem(`arrise_tour_seen_${encodeURIComponent(userId)}`, '1')
    }
    setTourOpen(false)
  }, [userId])

  if (loading) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--background)', flexDirection:'column', gap:16 }}>
      <div style={{ width:28, height:28, border:'2px solid var(--border)', borderTopColor:'var(--primary)', borderRadius:'50%', animation:'spin 0.7s linear infinite' }} />
      <div style={{ fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', fontSize:12, color:'var(--text-secondary)' }}>Loading workspace...</div>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  if (!user) {
    if (authMode) {
      return <AuthPage initialMode={authMode} onBack={() => setAuthMode(null)} />
    }

    return (
      <LandingPage
        onGetStarted={() => setAuthMode('register')}
        onLogin={() => setAuthMode('login')}
      />
    )
  }

  const Page = PAGES[page] || Dashboard

  return (
    <div style={{
      background: 'var(--background)',
      color: 'var(--text-primary)',
      minHeight:'100vh',
      display:'flex',
      flexDirection:'column',
      transition:'background 0.2s ease, color 0.2s ease'
    }}>
      <TopBar
        onNav={setPage}
        active={page}
        dark={dark}
        themePreference={themePreference}
        onThemeChange={handleThemeChange}
        onQuickCreate={handleQuickCreate}
        onStartTour={() => setTourOpen(true)}
        onLogout={() => setAuthMode('login')}
      />
      <div style={{ flex:1, minWidth:0, overflowY:'auto', background:'var(--background)', color:'var(--text-primary)', padding:'24px' }} className="app-page-content">
          <AnimatePresence mode="wait">
            <motion.div key={page}
              initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-6 }}
              transition={{ duration:0.16 }}>
                {page === 'settings'
                  ? <Settings themePreference={themePreference} onThemeChange={handleThemeChange} />
                  : page === 'dashboard'
                    ? <Page onNav={setPage} dark={dark} />
                    : <Page />}
            </motion.div>
          </AnimatePresence>
      </div>
      {tourOpen && <GuidedTour onClose={closeTour} onNavigate={setPage} />}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppInner />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: { fontSize:13, borderRadius:8, background:'var(--surface-elevated)', color:'var(--text-primary)', padding:'10px 14px', border:'1px solid var(--border)' },
            success: { iconTheme: { primary:'#333F2F', secondary:'#fff' } },
            error: { iconTheme: { primary:'#D9534F', secondary:'#fff' } },
          }}
        />
      </AppProvider>
    </AuthProvider>
  )
}