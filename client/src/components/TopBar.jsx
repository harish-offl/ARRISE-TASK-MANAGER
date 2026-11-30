import { useState, useRef, useEffect } from 'react'
import { Search, Plus, Bell, Sun, Moon, ChevronDown, X, LayoutDashboard, Users, UserCheck, FolderOpen, CheckSquare, FileText } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import PillNav from './PillNav'

const CREATE_ITEMS_FULL = [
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

const getTopBarStyle = dark => ({
  background: dark ? '#1A1A1A' : '#FFFFFF',
  borderBottom: `1px solid ${dark ? '#2A2A2A' : '#E3E3E3'}`,
  minHeight: 60,
  color: dark ? '#F5F7FA' : '#1F1F1F'
})

export default function TopBar({ onNav, active, dark, onToggleDark, onQuickCreate }) {
  const { user } = useAuth()
  const { notifications, setNotifications } = useApp()
  const [plusOpen, setPlusOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const plusRef = useRef()
  const notifRef = useRef()

  const unread = notifications.filter(n => !n.read).length

  const useEffectMount = () => {
    const close = e => {
      if (plusRef.current && !plusRef.current.contains(e.target)) setPlusOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }

  useEffect(useEffectMount, [])

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })))

  const navItems = [
    { label: 'Dashboard', href: 'dashboard', icon: <LayoutDashboard /> },
    { label: 'Leads', href: 'leads', icon: <Users /> },
    { label: 'Clients', href: 'clients', icon: <UserCheck /> },
    { label: 'Projects', href: 'projects', icon: <FolderOpen /> },
    { label: 'Tasks', href: 'tasks', icon: <CheckSquare /> },
    { label: 'Invoices', href: 'invoices', icon: <FileText /> },
  ]

  const createItems = getCreateItems(user?.role)

  return (
    <div className="flex items-center justify-between px-6 py-3 gap-2 flex-wrap"
      style={getTopBarStyle(dark)}>

      {/* Pill navigation */}
      <div className="hidden lg:flex min-w-0 flex-1" style={{ maxWidth: 760 }}>
        <PillNav
          logo={<span style={{ fontSize: 15, fontWeight: 800, color: dark ? '#fff' : '#18181b' }}>A</span>}
          logoAlt="ARRISE"
          logoHref="#"
          items={navItems}
          activeHref={active}
          onItemClick={(item, _index, event) => {
            event.preventDefault()
            onNav(item.href)
          }}
          theme={dark ? 'dark' : 'light'}
          layout="joined"
          size="md"
          surface="glass"
          itemStyle="plain"
          hoverEffect="glide"
          indicator="dot"
          highlightColor="#DCABEC"
          barColor={dark ? 'rgba(38,35,46,0.78)' : 'rgba(240,240,243,0.92)'}
          textColor={dark ? '#F4F4F5' : '#18181B'}
          collapse="auto"
          ariaLabel="Primary"
        />
      </div>

      {/* Search */}
      <div className="flex-1 max-w-sm relative min-w-[180px]">
        {searchOpen ? (
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#AAA' }} />
              <input className="inp" style={{ paddingLeft: 34, fontSize: 13 }}
                placeholder="Search leads, clients, tasks..." autoFocus
                value={q} onChange={e => setQ(e.target.value)} />
            </div>
            <button onClick={() => { setSearchOpen(false); setQ('') }} className="btn btn-ghost btn-xs"><X size={13} /></button>
          </div>
        ) : (
          <button onClick={() => setSearchOpen(true)} className="btn btn-ghost btn-sm w-full justify-start gap-2" style={{ color: dark ? '#B7C0CA' : '#5B6470' }}>
            <Search size={14} /><span style={{ fontSize: 13 }}>Search...</span>
          </button>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Create */}
        <div className="relative" ref={plusRef}>
          <button onClick={() => setPlusOpen(o => !o)} className="btn btn-primary btn-sm gap-1">
            <Plus size={14} /><span className="hidden sm:inline">Create</span><ChevronDown size={12} />
          </button>
          {plusOpen && (
            <div className="card" style={{ position: 'absolute', right: 0, top: '110%', minWidth: 190, zIndex: 100, padding: '6px 0', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
              {createItems.map(item => (
                <button key={item.label} onClick={() => { onQuickCreate(item); setPlusOpen(false) }}
                  style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 16px', fontSize: 13, color: dark ? '#F5F7FA' : '#333', background: 'none', border: 'none', cursor: 'pointer' }}
                  onMouseEnter={e => e.target.style.background = dark ? '#1F272E' : '#F3F3F1'}
                  onMouseLeave={e => e.target.style.background = 'none'}>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button onClick={() => setNotifOpen(o => !o)} className="btn btn-ghost btn-sm" style={{ position: 'relative', padding: '7px' }}>
            <Bell size={16} />
            {unread > 0 && (
              <span style={{ position: 'absolute', top: 3, right: 3, width: 7, height: 7, borderRadius: '50%', background: '#D9534F' }} />
            )}
          </button>
          {notifOpen && (
            <div className="card" style={{ position: 'absolute', right: 0, top: '110%', width: 300, zIndex: 100, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
              <div className="flex items-center justify-between p-3 border-b" style={{ borderColor: '#E3E3E3' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Notifications</span>
                {unread > 0 && <button onClick={markAllRead} style={{ fontSize: 11, color: '#4D7CFE', background: 'none', border: 'none', cursor: 'pointer' }}>Mark all read</button>}
              </div>
              <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <p style={{ fontSize: 13, color: '#777', padding: 16, textAlign: 'center' }}>No notifications</p>
                ) : notifications.slice(0, 10).map(n => (
                  <div key={n.id} style={{ padding: '10px 14px', borderBottom: '1px solid #F0F0F0', background: n.read ? 'transparent' : '#FAFFF5' }}>
                    <p style={{ fontSize: 13, fontWeight: n.read ? 400 : 600 }}>{n.title}</p>
                    <p style={{ fontSize: 11, color: '#777', marginTop: 2 }}>{n.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dark mode */}
        <button onClick={onToggleDark} className="btn btn-ghost btn-sm" style={{ padding: '7px' }}>
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Avatar */}
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: dark ? '#F5F7FA' : '#1F1F1F', color: dark ? '#1F1F1F' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          {user?.name?.[0]?.toUpperCase() || 'A'}
        </div>
      </div>
    </div>
  )
}