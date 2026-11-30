import { useState, useEffect, useCallback } from 'react'

// One-time migration: clear old sample data so user starts fresh
if (!localStorage.getItem('arrise_v2_clean')) {
  const keys = ['leads','clients','projects','tasks','invoices','payments','revenue','expenses','todos','team','notifications']
  keys.forEach(k => localStorage.removeItem('arrise_biz_' + k))
  localStorage.setItem('arrise_v2_clean', '1')
}
import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart2,
  Calendar,
  CheckSquare,
  CreditCard,
  FileArchive,
  FileText,
  FolderOpen,
  LayoutDashboard,
  ListTodo,
  Receipt,
  Settings as SettingsIcon,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import AuthPage from './pages/AuthPage'
import LandingPage from './pages/LandingPage'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import Dashboard from './pages/Dashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'
import UnauthorizedPage from './pages/UnauthorizedPage'
import Leads from './pages/Leads'
import Clients from './pages/Clients'
import Projects from './pages/Projects'
import Tasks from './pages/Tasks'
import Todos from './pages/Todos'
import Invoices from './pages/Invoices'
import Payments from './pages/Payments'
import Revenue from './pages/Revenue'
import Expenses from './pages/Expenses'
import Employees from './pages/Employees'
import Reports from './pages/Reports'
import CalendarView from './pages/CalendarView'
import Documents from './pages/Documents'
import Team from './pages/Team'
import Settings from './pages/Settings'

const PAGES = {
  dashboard: Dashboard,
  'employee-dashboard': EmployeeDashboard,
  employees: Employees,
  leads: Leads, clients: Clients, projects: Projects,
  tasks: Tasks, todos: Todos, invoices: Invoices, payments: Payments,
  revenue: Revenue, expenses: Expenses, reports: Reports,
  calendar: CalendarView, documents: Documents, team: Team, settings: Settings
}

// Role-to-dashboard mapping
const ROLE_DASHBOARD = {
  'super-admin': 'dashboard',
  admin: 'dashboard',
  partner: 'dashboard',
  'team-lead': 'employee-dashboard',
  employee: 'employee-dashboard'
}

// Pages allowed for non-admin roles
const EMPLOYEE_ONLY = ['employee-dashboard', 'tasks', 'todos', 'calendar', 'documents', 'settings']

// Sidebar navigation per role
const ALL_NAV = [
  { id: 'dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'leads',      icon: Users,           label: 'Leads' },
  { id: 'clients',    icon: UserCheck,       label: 'Clients' },
  { id: 'employees',  icon: UserCheck,       label: 'Employees' },
  { id: 'projects',   icon: FolderOpen,      label: 'Projects' },
  { id: 'tasks',      icon: CheckSquare,     label: 'Tasks' },
  { id: 'todos',      icon: ListTodo,        label: 'Common To-Do' },
  { id: 'invoices',   icon: FileText,        label: 'Invoices' },
  { id: 'payments',   icon: CreditCard,      label: 'Payments' },
  { id: 'revenue',    icon: TrendingUp,      label: 'Revenue' },
  { id: 'expenses',   icon: Receipt,         label: 'Expenses' },
  { id: 'reports',    icon: BarChart2,       label: 'Reports' },
  { id: 'calendar',   icon: Calendar,        label: 'Calendar' },
  { id: 'documents',  icon: FileArchive,     label: 'Documents' },
  { id: 'settings',   icon: SettingsIcon,    label: 'Settings' },
]

const PARTNER_NAV = [
  { id: 'employee-dashboard', icon: LayoutDashboard, label: 'My Workspace' },
  { id: 'tasks', icon: CheckSquare, label: 'My Tasks' },
  { id: 'todos', icon: ListTodo, label: 'My To-Dos' },
  { id: 'calendar', icon: Calendar, label: 'Calendar' },
  { id: 'settings', icon: SettingsIcon, label: 'Settings' },
]

const TEAM_LEAD_NAV = [
  { id: 'dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'tasks',      icon: CheckSquare,     label: 'My Tasks' },
  { id: 'todos',      icon: ListTodo,        label: 'To-Dos' },
  { id: 'calendar',   icon: Calendar,        label: 'Calendar' },
  { id: 'reports',    icon: BarChart2,       label: 'Team Reports' },
]

const EMPLOYEE_NAV = [
  { id: 'employee-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'tasks', icon: CheckSquare, label: 'My Tasks' },
  { id: 'todos', icon: ListTodo, label: 'To-Dos' },
  { id: 'calendar', icon: Calendar, label: 'Calendar' },
  { id: 'documents', icon: FileArchive, label: 'Documents' },
  { id: 'settings', icon: SettingsIcon, label: 'Settings' },
]

// Quick create items per role
const CREATE_ITEMS_ADMIN = [
  { label: 'Add Lead', page: 'leads', action: 'new' },
  { label: 'Add Client', page: 'clients', action: 'new' },
  { label: 'Add Employee', page: 'employees', action: 'new' },
  { label: 'Add Project', page: 'projects', action: 'new' },
  { label: 'Add Task', page: 'tasks', action: 'new' },
  { label: 'Add Invoice', page: 'invoices', action: 'new' },
  { label: 'Record Payment', page: 'payments', action: 'new' },
  { label: 'Add Revenue', page: 'revenue', action: 'new' },
  { label: 'Add Expense', page: 'expenses', action: 'new' },
  { label: 'Add Common To-Do', page: 'todos', action: 'new' },
]

const CREATE_ITEMS_PARTNER = [
  { label: 'Add Task', page: 'tasks', action: 'new' },
  { label: 'Add Invoice', page: 'invoices', action: 'new' },
  { label: 'Record Payment', page: 'payments', action: 'new' },
  { label: 'Add Revenue', page: 'revenue', action: 'new' },
  { label: 'Add Expense', page: 'expenses', action: 'new' },
]

const CREATE_ITEMS_TEAM_LEAD = [
  { label: 'Add Task', page: 'tasks', action: 'new' },
  { label: 'Add Project', page: 'projects', action: 'new' },
]

const CREATE_ITEMS_EMPLOYEE = [
  { label: 'Add Task', page: 'tasks', action: 'new' },
]

function getNavForRole(role) {
  const r = role ? role.trim().toLowerCase() : 'employee'
  switch (r) {
    case 'super-admin':
    case 'admin':
      return ALL_NAV
    case 'partner':
      return PARTNER_NAV
    case 'team-lead':
      return TEAM_LEAD_NAV
    case 'employee':
    default:
      return EMPLOYEE_NAV
  }
}

function getCreateItems(role) {
  const r = role ? role.trim().toLowerCase() : 'employee'
  switch (r) {
    case 'super-admin':
    case 'admin':
      return CREATE_ITEMS_ADMIN
    case 'partner':
      return CREATE_ITEMS_PARTNER
    case 'team-lead':
      return CREATE_ITEMS_TEAM_LEAD
    case 'employee':
    default:
      return CREATE_ITEMS_EMPLOYEE
  }
}

function getPageForRole(role) {
  if (!role) return 'employee-dashboard'
  const r = String(role).trim().toLowerCase()
  return ROLE_DASHBOARD[r] || 'employee-dashboard'
}

function isPageAllowed(role, page) {
  if (role === 'employee' || role === 'team-lead' || role === 'partner') {
    return EMPLOYEE_ONLY.includes(page)
  }
  return true
}

function AppInner() {
  const { user, loading } = useAuth()
  const [authMode, setAuthMode] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('arrise_theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    if (user) {
      setPage(getPageForRole(user.role))
    }
  }, [user])

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
    localStorage.setItem('arrise_theme', dark ? 'dark' : 'light')
  }, [dark])

  const handleQuickCreate = useCallback(({ page: p }) => {
    setPage(p)
  }, [])

  if (loading) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#F3F3F1', flexDirection:'column', gap:16 }}>
      <div style={{ width:28, height:28, border:'2px solid #E3E3E3', borderTopColor:'#1F1F1F', borderRadius:'50%', animation:'spin 0.7s linear infinite' }} />
      <div style={{ fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', fontSize:12, color:'#555' }}>Loading workspace...</div>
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

  const pageAllowed = isPageAllowed(user.role, page)
  const Page = PAGES[page] || Dashboard
  const sideW = collapsed ? 60 : 220

  // Determine sidebar navigation based on role
  const role = user?.role ? user.role.trim().toLowerCase() : 'employee'
  const NAV = getNavForRole(role)
  const createItems = getCreateItems(role)
  const roleLabels = {
    'super-admin': 'Super Admin',
    admin: 'Admin',
    partner: 'Partner',
    'team-lead': 'Team Lead',
    employee: 'Employee',
  }
  const roleLabel = roleLabels[role] || 'Employee'

  return (
    <div style={{
      background: dark ? '#141414' : '#F3F3F1',
      color: dark ? '#F5F7FA' : '#1F1F1F',
      minHeight:'100vh',
      display:'flex',
      transition:'background 0.2s ease, color 0.2s ease'
    }}>
      <Sidebar active={page} onNav={setPage} collapsed={collapsed} setCollapsed={setCollapsed} dark={dark} />

      <div style={{ flex:1, minWidth:0, background: dark ? '#141414' : '#F3F3F1', color: dark ? '#F5F7FA' : '#1F1F1F' }} className="hidden md:flex md:flex-col">
        <TopBar onNav={setPage} active={page} dark={dark} onToggleDark={() => setDark(d=>!d)} onQuickCreate={handleQuickCreate} />
        <div style={{ flex:1, overflowY:'auto', padding:'24px 24px' }}>
          <AnimatePresence mode="wait">
            <motion.div key={page}
              initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-6 }}
              transition={{ duration:0.16 }}>
                {pageAllowed
                  ? page === 'settings'
                    ? <Settings dark={dark} onToggleDark={()=>setDark(d=>!d)} />
                    : page === 'dashboard' || page === 'employee-dashboard'
                      ? <Page onNav={setPage} dark={dark} />
                      : <Page />
                  : <UnauthorizedPage onBack={() => setPage(getPageForRole(user.role))} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col w-full md:hidden" style={{ marginTop:52 }}>
        <div style={{ flex:1, overflowY:'auto', padding:'20px 16px' }}>
          <AnimatePresence mode="wait">
            <motion.div key={page}
              initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
              transition={{ duration:0.16 }}>
                {pageAllowed
                  ? page === 'settings'
                    ? <Settings dark={dark} onToggleDark={()=>setDark(d=>!d)} />
                    : page === 'dashboard' || page === 'employee-dashboard'
                      ? <Page onNav={setPage} dark={dark} />
                      : <Page />
                  : <UnauthorizedPage onBack={() => setPage(getPageForRole(user.role))} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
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
            style: { fontSize:13, borderRadius:8, background:'#1F1F1F', color:'#fff', padding:'10px 14px' },
            success: { iconTheme: { primary:'#2E8B57', secondary:'#fff' } },
            error: { iconTheme: { primary:'#D9534F', secondary:'#fff' } },
          }}
        />
      </AppProvider>
    </AuthProvider>
  )
}