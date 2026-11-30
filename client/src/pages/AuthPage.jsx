import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './AuthPage.css'

export default function AuthPage({ initialMode = 'login', onBack }) {
  const { login, register } = useAuth()
  const [mode, setMode] = useState(initialMode)
  const [form, setForm] = useState({
    name: '',
    email: initialMode === 'login' ? 'admin@arrise.com' : '',
    password: initialMode === 'login' ? 'Admin@123' : '',
  })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [msg, setMsg] = useState(null)

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))
  const showMsg = (text, type = 'error') => setMsg({ text, type })
  const clearMsg = () => setMsg(null)

  const validateForm = () => {
    if (!form.email.trim()) {
      showMsg('Please enter your email.')
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      showMsg('Please enter a valid email address.')
      return false
    }
    if (!form.password) {
      showMsg('Please enter your password.')
      return false
    }
    return true
  }

  const submit = async (e) => {
    e.preventDefault()
    clearMsg()
    if (!validateForm()) return

    setLoading(true)
    try {
      if (mode === 'login') await login(form.email, form.password)
      else await register(form.name, form.email, form.password)
    } catch (err) {
      showMsg(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleForgot = (e) => {
    e.preventDefault()
    if (!form.email) {
      showMsg('Please enter your email first, then click Forgot password.')
      return
    }
    showMsg('If an account exists for this email, a reset link has been sent.', 'info')
  }

  return (
    <div className="auth-page">
      <div className="auth-shell">
        {onBack && (
          <button type="button" className="auth-back" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to home
          </button>
        )}

        <div className="auth-brand" aria-label="ARRISE">
          <div className="auth-brand-mark"><span>A</span></div>
          <div className="auth-brand-name">arrise<span>.</span></div>
        </div>

        <h1 className="auth-heading">
          {mode === 'login' ? <>Welcome <span>back.</span></> : <>Create your <span>workspace.</span></>}
        </h1>
        <p className="auth-subtitle">
          {mode === 'login'
            ? 'Sign in to manage your projects, tasks, and team.'
            : 'Start organizing your work and moving your business forward.'}
        </p>

        <div className="auth-card">
          {msg && (
            <div className={`auth-message ${msg.type === 'info' ? 'auth-message-info' : ''}`}>
              {msg.text}
            </div>
          )}

          <form className="auth-form" onSubmit={submit}>
            {mode === 'register' && (
              <div>
                <label className="auth-label">Full Name</label>
                <input className="auth-input" placeholder="Enter your full name" value={form.name} onChange={f('name')} required />
              </div>
            )}

            <div>
              <label className="auth-label">Email</label>
              <input
                className="auth-input"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={f('email')}
                required
                autoComplete="email"
              />
            </div>

            <div>
              <div className="auth-password-label">
                <label className="auth-label">Password</label>
                {mode === 'login' && (
                  <button type="button" className="auth-forgot" onClick={handleForgot}>Forgot password?</button>
                )}
              </div>
              <div className="auth-input-wrap">
                <input
                  className="auth-input auth-input-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={f('password')}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button type="button" className="auth-show-password" onClick={() => setShowPassword(v => !v)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading
                ? (mode === 'login' ? 'Signing in...' : 'Creating...')
                : mode === 'login' ? 'Sign In' : 'Create account'}
            </button>
          </form>

          {mode === 'login' && (
            <>
              <div className="auth-demo-divider">Demo accounts</div>
              <div className="auth-demo-list">
                <div className="auth-demo-account">Admin: admin@arrise.com / Admin@123</div>
                <div className="auth-demo-account">Employee: employee@arrise.com / Employee@123</div>
              </div>
            </>
          )}
        </div>

        <p className="auth-switch">
          {mode === 'login' ? 'Need a workspace account? ' : 'Already have an account? '}
          <button
            type="button"
            onClick={() => { clearMsg(); setMode(mode === 'login' ? 'register' : 'login'); setShowPassword(false) }}
          >
            {mode === 'login' ? 'Create one' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}

