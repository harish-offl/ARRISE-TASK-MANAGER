import { createContext, useContext, useState, useEffect } from 'react'
import { hashPassword, verifyPassword } from '../utils/crypto'

const AuthContext = createContext(null)
const SESSION_KEY = 'arrise_auth'
const TOKEN_KEY = 'arrise_token'

function getUsers() {
  try { return JSON.parse(localStorage.getItem('arrise_users') || '{}') } catch { return {} }
}
function saveUsers(users) {
  localStorage.setItem('arrise_users', JSON.stringify(users))
}

const VALID_ROLES = ['super-admin', 'admin', 'partner', 'team-lead', 'employee']

function isValidRole(role) {
  return VALID_ROLES.includes(role)
}

function normalizeRole(role) {
  if (!role) return 'employee'
  const lower = String(role).trim().toLowerCase()
  if (VALID_ROLES.includes(lower)) return lower
  return 'employee'
}

async function ensureSeedUsers() {
  const users = getUsers()
  const adminEmail = 'admin@arrise.com'
  const employeeEmail = 'employee@arrise.com'

  if (!users[adminEmail]) {
    users[adminEmail] = {
      id: 'admin-1',
      name: 'Arrise User',
      email: adminEmail,
      role: 'admin',
      status: 'active',
      passwordHash: await hashPassword('Admin@123'),
      department: 'Management',
      phone: '+91 98765 43210',
      createdAt: Date.now(),
    }
  }

  if (!users[employeeEmail]) {
    users[employeeEmail] = {
      id: 'employee-1',
      name: 'Annamalai',
      email: employeeEmail,
      role: 'employee',
      status: 'active',
      passwordHash: await hashPassword('Employee@123'),
      department: 'Operations',
      phone: '+91 91234 56789',
      createdAt: Date.now(),
    }
  }

  if (users[adminEmail]?.id === 'admin-1' && users[adminEmail].name === 'Arrise Admin') {
    users[adminEmail].name = 'Arrise User'
  }
  if (users[employeeEmail]?.id === 'employee-1' && users[employeeEmail].name === 'Annamalai Employee') {
    users[employeeEmail].name = 'Annamalai'
  }

  saveUsers(users)
}

function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') } catch { return null }
}
function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}
function clearSession() {
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(TOKEN_KEY)
}
function saveToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const bootstrap = async () => {
      await ensureSeedUsers()
      const session = getSession()
      if (session?.user) {
        const current = session.user
        setUser({
          id: current.id || current.email,
          name: current.name,
          email: current.email,
          role: normalizeRole(current.role),
          status: current.status || 'active',
          department: current.department || '',
          phone: current.phone || '',
        })
      }
      setLoading(false)
    }

    bootstrap()
  }, [])

  const register = async (name, email, password) => {
    const users = getUsers()
    const key = (email || '').trim().toLowerCase()
    const displayName = (name || '').trim()
    if (!displayName) throw new Error('Please enter your name.')
    if (!key) throw new Error('Please enter your email.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key)) throw new Error('Please enter a valid email address.')
    if (users[key]) throw new Error('An account already exists for this email.')
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password || '')) {
      throw new Error('Use at least 8 characters with uppercase and lowercase letters, a number, and a symbol.')
    }

    const hash = await hashPassword(password)
    users[key] = {
      id: `user-${Date.now()}`,
      name: displayName,
      email: key,
      role: 'employee',
      status: 'active',
      passwordHash: hash,
      department: 'Operations',
      phone: '',
      createdAt: Date.now(),
    }
    saveUsers(users)

    const userData = {
      id: users[key].id,
      name: users[key].name,
      email: key,
      role: 'employee',
      status: 'active',
      department: users[key].department,
      phone: users[key].phone,
    }

    saveSession({ method: 'local', user: userData })
    saveToken(null)
    setUser(userData)
    return userData
  }

  const login = async (email, password) => {
    const users = getUsers()
    const key = (email || '').trim().toLowerCase()
    if (!key) throw new Error('Please enter your email.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key)) throw new Error('Please enter a valid email address.')

    const u = users[key]
    if (!u) throw new Error('Email or password is incorrect.')
    if (u.status === 'inactive' || u.status === 'suspended') throw new Error('Your account is currently inactive. Please contact your administrator.')

    const valid = await verifyPassword(password, u.passwordHash)
    if (!valid) throw new Error('Email or password is incorrect.')

    const userData = {
      id: u.id,
      name: u.name,
      email: key,
      role: normalizeRole(u.role),
      status: u.status || 'active',
      department: u.department || '',
      phone: u.phone || '',
    }

    saveSession({ method: 'local', user: userData })
    saveToken(null)
    setUser(userData)
    return userData
  }

  const logout = () => {
    clearSession()
    setUser(null)
  }

  const updateUser = (updates) => {
    const users = getUsers()
    const key = user?.email
    if (!key) throw new Error('No user logged in')

    if (users[key]) {
      users[key] = { ...users[key], ...updates }
      saveUsers(users)
    }

    const updatedUser = { ...user, ...updates }
    saveSession({ method: 'local', user: updatedUser })
    setUser(updatedUser)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}
export const useAuth = () => useContext(AuthContext)
