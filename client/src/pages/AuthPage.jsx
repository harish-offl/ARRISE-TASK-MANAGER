import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './AuthPage.css'

export default function AuthPage({ initialMode = 'login', onBack }) {
  const { login, register } = useAuth()
  const [mode, setMode] = useState(initialMode)
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [msg, setMsg] = useState(null)

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))
  const showMsg = (text, type = 'error') => setMsg({ text, type })
  const clearMsg = () => setMsg(null)

  const validateForm = () => {
    if (mode === 'register' && !form.name.trim()) {
      showMsg('Please enter your name.')
      return false
    }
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
    if (mode === 'register') {
      const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
      if (!strongPassword.test(form.password)) {
        showMsg('Use at least 8 characters with uppercase and lowercase letters, a number, and a symbol.')
        return false
      }
      if (form.password !== form.confirmPassword) {
        showMsg('Your passwords do not match.')
        return false
      }
    }
    return true
  }

  const submit = async (e) => {
    e.preventDefault()
    clearMsg()
    if (!validateForm()) return

    setLoading(true)
    try {
      if (mode === 'register') {
        await register(form.name, form.email, form.password)
      } else {
        await login(form.email, form.password)
      }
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
          {mode === 'login' ? <>Welcome <span>back.</span></> : <>Create your <span>account.</span></>}
        </h1>
        <p className="auth-subtitle">
          {mode === 'login'
            ? 'Sign in to your workspace and continue where you left off.'
            : 'Set up your account to start organizing your workspace.'}
        </p>

        <div className="auth-card">
          <div className="auth-mode-switch" role="tablist" aria-label="Account access">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={mode === 'login' ? 'auth-mode-active' : ''}
              onClick={() => {
                clearMsg()
                setMode('login')
                setShowPassword(false)
              }}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={mode === 'register' ? 'auth-mode-active' : ''}
              onClick={() => {
                clearMsg()
                setMode('register')
                setShowPassword(false)
              }}
            >
              Create account
            </button>
          </div>

          {msg && (
            <div
              className={`auth-message ${msg.type === 'info' ? 'auth-message-info' : ''}`}
              role={msg.type === 'info' ? 'status' : 'alert'}
            >
              {msg.text}
            </div>
          )}

          <form className="auth-form" onSubmit={submit}>
            {mode === 'register' && (
              <div>
                <label className="auth-label" htmlFor="auth-name">Name</label>
                <input
                  id="auth-name"
                  className="auth-input"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={f('name')}
                  required
                  autoComplete="name"
                />
              </div>
            )}

            <div>
              <label className="auth-label" htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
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
                <label className="auth-label" htmlFor="auth-password">Password</label>
                {mode === 'login' && (
                  <button type="button" className="auth-forgot" onClick={handleForgot}>
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="auth-input-wrap">
                <input
                  id="auth-password"
                  className="auth-input auth-input-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={f('password')}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  className="auth-show-password"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(v => !v)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {mode === 'register' && (
                <p className="auth-password-hint">
                  At least 8 characters, including uppercase and lowercase letters, a number, and a symbol.
                </p>
              )}
            </div>

            {mode === 'register' && (
              <div>
                <label className="auth-label" htmlFor="auth-confirm-password">Confirm password</label>
                <div className="auth-input-wrap">
                  <input
                    id="auth-confirm-password"
                    className="auth-input auth-input-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password again"
                    value={form.confirmPassword}
                    onChange={f('confirmPassword')}
                    required
                    autoComplete="new-password"
                  />
                </div>
              </div>
            )}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading
                ? (mode === 'login' ? 'Signing in...' : 'Creating account...')
                : (mode === 'login' ? 'Sign In' : 'Create account')}
            </button>
          </form>

          <p className="auth-switch">
            {mode === 'login' ? 'Need a workspace account? ' : 'Already have an account? '}
            <button
              type="button"
              onClick={() => {
                clearMsg()
                setMode(mode === 'login' ? 'register' : 'login')
                setShowPassword(false)
              }}
            >
              {mode === 'login' ? 'Create one' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}