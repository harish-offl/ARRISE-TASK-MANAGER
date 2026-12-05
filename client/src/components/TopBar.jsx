import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Search, Plus, Bell, Sun, Moon, Monitor, ChevronDown, X, LayoutDashboard, Users, UserCheck, FolderOpen, CheckSquare, ListTodo, FileText, CreditCard, TrendingUp, Receipt, BarChart2, Calendar, FileArchive, Settings, LogOut, Check, CircleHelp } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import './TopBar.css'

const CREATE_ITEMS_FULL = [
  { label: 'Add Lead', page: 'leads', action: 'new' },
  { label: 'Add Client', page: 'clients', action: 'new' },
  { label: 'Add Team Member', page: 'team', action: 'new' },
  { label: 'Add Project', page: 'projects', action: 'new' },
  { label: 'Add Task', page: 'tasks', action: 'new' },
  { label: 'Add Invoice', page: 'invoices', action: 'new' },
  { label: 'Record Payment', page: 'payments', action: 'new' },
  { label: 'Add Revenue', page: 'revenue', action: 'new' },
  { label: 'Add Expense', page: 'expenses', action: 'new' },
  { label: 'Add Common To-Do', page: 'todos', action: 'new' },
]

const getTopBarStyle = () => ({
  background: 'var(--navigation-background)',
  borderBottom: '1px solid var(--border)',
  minHeight: 60,
  color: 'var(--text-primary)'
})

export default function TopBar({ onNav, active, dark, themePreference, onThemeChange, onQuickCreate, onStartTour, onLogout }) {
  const { user, logout } = useAuth()
  const { notifications, setNotifications } = useApp()
  const [plusOpen, setPlusOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState(null)
  const [navMenuPosition, setNavMenuPosition] = useState({ top: 0, left: 0 })
  const plusRef = useRef()
  const notifRef = useRef()
  const accountRef = useRef()
  const themeRef = useRef()
  const navRef = useRef()
  const navMenuRef = useRef()

  const unread = notifications.filter(n => !n.read).length

  const useEffectMount = () => {
    const close = e => {
      if (plusRef.current && !plusRef.current.contains(e.target)) setPlusOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false)
      if (themeRef.current && !themeRef.current.contains(e.target)) setThemeOpen(false)
      if (
        navRef.current && !navRef.current.contains(e.target) &&
        navMenuRef.current && !navMenuRef.current.contains(e.target)
      ) setOpenGroup(null)
    }
    const closeNavMenu = () => setOpenGroup(null)
    document.addEventListener('mousedown', close)
    window.addEventListener('resize', closeNavMenu)
    const navElement = navRef.current
    navElement?.addEventListener('scroll', closeNavMenu)
    return () => {
      document.removeEventListener('mousedown', close)
      window.removeEventListener('resize', closeNavMenu)
      navElement?.removeEventListener('scroll', closeNavMenu)
    }
  }

  useEffect(useEffectMount, [])

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })))

  const navGroups = [
    {
      id: 'crm',
      label: 'CRM',
      items: [
        { label: 'Leads', href: 'leads', icon: Users },
        { label: 'Clients', href: 'clients', icon: UserCheck },
        { label: 'Team', href: 'team', icon: UserCheck },
      ],
    },
    {
      id: 'operations',
      label: 'Operations',
      items: [
        { label: 'Projects', href: 'projects', icon: FolderOpen },
        { label: 'Tasks', href: 'tasks', icon: CheckSquare },
        { label: 'Common To-Do', href: 'todos', icon: ListTodo },
      ],
    },
    {
      id: 'finance',
      label: 'Finance',
      items: [
        { label: 'Invoices', href: 'invoices', icon: FileText },
        { label: 'Payments', href: 'payments', icon: CreditCard },
        { label: 'Revenue', href: 'revenue', icon: TrendingUp },
        { label: 'Expenses', href: 'expenses', icon: Receipt },
      ],
    },
    {
      id: 'workspace',
      label: 'Analytics',
      items: [
        { label: 'Reports', href: 'reports', icon: BarChart2 },
        { label: 'Calendar', href: 'calendar', icon: Calendar },
        { label: 'Documents', href: 'documents', icon: FileArchive },
      ],
    },
  ]

  const handleLogout = () => {
    logout()
    if (onLogout) onLogout()
  }

  const toggleNavGroup = (groupId, event) => {
    if (openGroup === groupId) {
      setOpenGroup(null)
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const menuWidth = 210
    setNavMenuPosition({
      top: rect.bottom + 8,
      left: Math.max(8, Math.min(rect.left, window.innerWidth - menuWidth - 8)),
    })
    setOpenGroup(groupId)
  }

  const activeNavGroup = navGroups.find(group => group.id === openGroup)

  return (
    <div className="topbar-layout"
      style={getTopBarStyle()}>

      <div className="topbar-brand" aria-label="ARRISE workspace">
        <div className="topbar-brand-mark">A</div>
        <div className="topbar-brand-copy">
          <strong>ARRISE</strong>
          <span>Partners in Progress</span>
        </div>
      </div>

      <nav className="topbar-navigation" aria-label="Primary navigation" ref={navRef}>
        <button
          type="button"
          className={`topbar-nav-item ${active === 'dashboard' ? 'active' : ''}`}
          aria-label="Dashboard"
          onClick={() => { setOpenGroup(null); onNav('dashboard') }}
          aria-current={active === 'dashboard' ? 'page' : undefined}
        >
          <LayoutDashboard size={14} aria-hidden="true" />
          <span>Dashboard</span>
        </button>

        {navGroups.map(group => {
          const groupActive = group.items.some(item => item.href === active)
          return (
            <div className="topbar-nav-group" key={group.id}>
              <button
                type="button"
                className={`topbar-nav-item ${groupActive ? 'active' : ''}`}
                aria-label={group.label}
                aria-haspopup="true"
                aria-controls={`topbar-nav-menu-${group.id}`}
                onClick={event => toggleNavGroup(group.id, event)}
                aria-expanded={openGroup === group.id}
              >
                <span>{group.label}</span>
                <ChevronDown size={12} aria-hidden="true" />
              </button>
            </div>
          )
        })}

        <button
          type="button"
          className={`topbar-nav-item topbar-settings ${active === 'settings' ? 'active' : ''}`}
          aria-label="Settings"
          onClick={() => { setOpenGroup(null); onNav('settings') }}
          aria-current={active === 'settings' ? 'page' : undefined}
        >
          <Settings size={14} aria-hidden="true" />
          <span>Settings</span>
        </button>
      </nav>

      {activeNavGroup && createPortal(
        <div
          ref={navMenuRef}
          id={`topbar-nav-menu-${activeNavGroup.id}`}
          className="topbar-nav-menu card"
          style={{ top: navMenuPosition.top, left: navMenuPosition.left }}
        >
          {activeNavGroup.items.map(({ label, href, icon: Icon }) => (
            <button
              type="button"
              key={href}
              className={active === href ? 'active' : ''}
              onClick={() => { setOpenGroup(null); onNav(href) }}
              aria-current={active === href ? 'page' : undefined}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>,
        document.body
      )}

      {/* Search */}
      <div className="topbar-search">
        {searchOpen ? (
          <div className="topbar-search-field">
            <Search size={15} aria-hidden="true" />
            <input
                className="topbar-search-input"
                aria-label="Search"
                placeholder="Search leads, clients, tasks..." autoFocus
                value={q} onChange={e => setQ(e.target.value)} />
            <button
              type="button"
              onClick={() => { setSearchOpen(false); setQ('') }}
              className="topbar-search-close"
              aria-label="Close search"
            >
              <X size={15} />
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setSearchOpen(true)} className="topbar-search-button">
            <Search size={15} aria-hidden="true" /><span>Search...</span>
          </button>
        )}
      </div>

      {/* Right actions */}
      <div className="topbar-actions">
        <button
          type="button"
          onClick={onStartTour}
          className="btn btn-ghost btn-sm topbar-icon-button topbar-tour-button"
          aria-label="Take a guided tour"
          title="Take a guided tour"
        >
          <CircleHelp size={16} />
        </button>

        {/* Create */}
        <div className="relative" ref={plusRef}>
          <button
            type="button"
            onClick={() => setPlusOpen(o => !o)}
            className="btn btn-primary btn-sm topbar-create"
            aria-expanded={plusOpen}
          >
            <Plus size={14} /><span className="topbar-create-label">Create</span><ChevronDown size={12} />
          </button>
          {plusOpen && (
            <div className="card" style={{ position: 'absolute', right: 0, top: '110%', minWidth: 190, zIndex: 100, padding: '6px 0', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
              {CREATE_ITEMS_FULL.map(item => (
                <button key={item.label} onClick={() => { onQuickCreate(item); setPlusOpen(false) }}
                  style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 16px', fontSize: 13, color: 'var(--text-primary)', background: 'none', border: 'none', cursor: 'pointer' }}
                  onMouseEnter={e => e.target.style.background = 'var(--soft-hover)'}
                  onMouseLeave={e => e.target.style.background = 'none'}>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen(o => !o)}
            className="btn btn-ghost btn-sm topbar-icon-button"
            aria-label="Notifications"
            aria-expanded={notifOpen}
          >
            <Bell size={16} />
            {unread > 0 && (
              <span style={{ position: 'absolute', top: 3, right: 3, width: 7, height: 7, borderRadius: '50%', background: '#D9534F' }} />
            )}
          </button>
          {notifOpen && (
            <div className="card" style={{ position: 'absolute', right: 0, top: '110%', width: 300, zIndex: 100, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
              <div className="flex items-center justify-between p-3 border-b" style={{ borderColor: 'var(--border)' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Notifications</span>
                {unread > 0 && <button onClick={markAllRead} style={{ fontSize: 11, color: 'var(--info)', background: 'none', border: 'none', cursor: 'pointer' }}>Mark all read</button>}
              </div>
              <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <p style={{ fontSize: 13, color: '#777', padding: 16, textAlign: 'center' }}>No notifications</p>
                ) : notifications.slice(0, 10).map(n => (
                  <div key={n.id} style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', background: n.read ? 'transparent' : 'var(--brand-peach-bg)' }}>
                    <p style={{ fontSize: 13, fontWeight: n.read ? 400 : 600 }}>{n.title}</p>
                    <p style={{ fontSize: 11, color: '#777', marginTop: 2 }}>{n.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme selector */}
        <div className="relative" ref={themeRef}>
          <button
            type="button"
            onClick={() => setThemeOpen(open => !open)}
            className="btn btn-ghost btn-sm topbar-icon-button"
            aria-label={`Theme: ${themePreference}`}
            title={`Theme: ${themePreference}`}
            aria-expanded={themeOpen}
          >
            {themePreference === 'system' ? <Monitor size={15} /> : dark ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          {themeOpen && (
            <div className="card topbar-theme-menu" role="group" aria-label="Choose theme">
              {[
                { id: 'light', label: 'Light', Icon: Sun },
                { id: 'dark', label: 'Dark', Icon: Moon },
                { id: 'system', label: 'System', Icon: Monitor },
              ].map(({ id, label, Icon }) => (
                <button
                  type="button"
                  key={id}
                  className={themePreference === id ? 'selected' : ''}
                  aria-pressed={themePreference === id}
                  onClick={() => { onThemeChange(id); setThemeOpen(false) }}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{label}</span>
                  {themePreference === id && <Check size={14} aria-hidden="true" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="relative" ref={accountRef}>
          <button
            type="button"
            className="topbar-avatar"
            aria-label={`${user?.name || 'User'} account`}
            aria-expanded={accountOpen}
            onClick={() => setAccountOpen(o => !o)}
          >
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </button>
          {accountOpen && (
            <div className="card topbar-account-menu">
              <div className="topbar-account-name">
                <strong>{user?.name || 'User'}</strong>
                <span>{user?.email || ''}</span>
              </div>
              <button type="button" onClick={() => { setAccountOpen(false); onStartTour() }}>
                <CircleHelp size={14} />
                Take a guided tour
              </button>
              <button type="button" onClick={handleLogout}>
                <LogOut size={14} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}