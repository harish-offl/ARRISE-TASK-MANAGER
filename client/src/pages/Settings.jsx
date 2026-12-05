import { useState } from 'react'
import { Save, Building2, User, Bell, Trash2, AlertTriangle, Sun, Moon, Monitor, Check, MessageSquare, Sparkles, RotateCcw } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { getMessageSettings, saveMessageSettings, buildMessage, NICHE_GROUPS, TEMPLATE_TOKENS } from '../utils/messageTemplates'
import toast from 'react-hot-toast'

const EMPTY_BIZ = { name: '', address: '', phone: '', email: '', gst: '', logo: '', bank: '', upi: '' }
const INV_FORMATS = ['AD-INV-001', 'AD-2026-001', 'INV-JUL-001', 'Custom']

export default function Settings({ themePreference, onThemeChange }) {
  const { user, updateUser } = useAuth()
  const { resetAllData } = useApp()
  const [tab, setTab] = useState('business')
  const [biz, setBiz] = useState(() => {
    try {
      const saved = localStorage.getItem('arrise_biz_settings')
      return saved ? JSON.parse(saved) : EMPTY_BIZ
    } catch { return EMPTY_BIZ }
  })
  const [invFormat, setInvFormat] = useState(() => localStorage.getItem('arrise_inv_format') || 'AD-INV-001')
  const [profile, setProfile] = useState({ name: user?.name || '', email: '' })
  const [confirmReset, setConfirmReset] = useState(false)
  const [msg, setMsg] = useState(getMessageSettings)
  const [preview, setPreview] = useState({ group: 'Food & Beverage', business: 'Bon Appetit', city: 'Madurai', rating: '4.8', reviews: '120', website: '' })

  const saveBiz = () => {
    localStorage.setItem('arrise_biz_settings', JSON.stringify(biz))
    toast.success('Business details saved')
  }

  const saveProfile = () => {
    try { updateUser({ name: profile.name }); toast.success('Profile updated') }
    catch (e) { toast.error(e.message) }
  }

  const saveInvFormat = () => {
    localStorage.setItem('arrise_inv_format', invFormat)
    toast.success('Invoice format saved')
  }

  const saveMessages = () => {
    saveMessageSettings(msg)
    toast.success('Custom messages saved')
  }

  const setNicheTemplate = (group, value) =>
    setMsg(p => ({ ...p, nicheTemplates: { ...p.nicheTemplates, [group]: value } }))

  const resetNiche = (group) => setNicheTemplate(group, '')

  const previewLead = {
    company: preview.business || 'Your Business',
    name: '',
    category: '',
    industry: '',
    city: preview.city,
    totalScore: preview.rating,
    reviewsCount: preview.reviews,
    website: preview.website,
  }
  const previewMessage = buildMessage(previewLead, msg, preview.group)

  const handleReset = () => {
    resetAllData()
    setConfirmReset(false)
    toast.success('All data cleared. You can now enter your own data.')
  }

  const fb = (k) => (e) => setBiz(p => ({ ...p, [k]: e.target.value }))
  const fp = (k) => (e) => setProfile(p => ({ ...p, [k]: e.target.value }))

  const TABS = [
    ['business', 'Business'],
    ['invoice', 'Invoice'],
    ['messages', 'Custom Messages'],
    ['profile', 'Profile'],
    ['notifications', 'Notifications'],
    ['appearance', 'Appearance'],
    ['data', 'Data'],
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title">{tab === 'appearance' ? 'Appearance' : 'Settings'}</h1>
        <p className="page-sub">{tab === 'appearance' ? 'Customize how your workspace looks.' : 'Configure your business and preferences'}</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
        {TABS.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{
              padding: '9px 18px', fontSize: 13, fontWeight: tab === id ? 600 : 400,
              color: tab === id ? 'var(--text-primary)' : 'var(--text-muted)',
              borderTop: 0, borderLeft: 0, borderRight: 0,
              borderBottom: tab === id ? '2px solid var(--primary)' : '2px solid transparent',
              background: 'none', cursor: 'pointer',
              marginBottom: -1, whiteSpace: 'nowrap'
            }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── Business Details ── */}
      {tab === 'business' && (
        <div className="card" style={{ padding: 24, maxWidth: 580 }}>
          <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Building2 size={16} /> Business Details
          </p>
          <p style={{ fontSize: 12, color: '#777', marginBottom: 20 }}>
            These details auto-fill in every invoice you create.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['name', 'Business Name', 'e.g. Arrise Digital'],
                ['address', 'Business Address', 'Street, City, State, PIN'],
                ['phone', 'Phone Number', '+91 XXXXX XXXXX'],
                ['email', 'Email Address', 'hello@yourbusiness.com'],
                ['gst', 'GST Number', '27XXXXX1234Z1ZX'],
                ['upi', 'UPI ID', 'yourname@upi'],
              ].map(([k, l, ph]) => (
                <div key={k}>
                  <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>{l}</label>
                  <input className="inp" value={biz[k] || ''} onChange={fb(k)} placeholder={ph} />
                </div>
              ))}
              <div className="col-span-2">
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Bank Details</label>
                <textarea className="inp" rows={2} value={biz.bank || ''} onChange={fb('bank')}
                  placeholder="Account Name, Account No, IFSC, Bank Name" style={{ resize: 'vertical' }} />
              </div>
            </div>
            <button onClick={saveBiz} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-end' }}>
              <Save size={13} /> Save Business Details
            </button>
          </div>
        </div>
      )}

      {/* ── Invoice ── */}
      {tab === 'invoice' && (
        <div className="card" style={{ padding: 24, maxWidth: 460 }}>
          <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Invoice Settings</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Invoice Number Format</label>
              <select className="inp" value={invFormat} onChange={e => setInvFormat(e.target.value)}>
                {INV_FORMATS.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div style={{ padding: '12px 14px', background: '#F3F3F1', borderRadius: 8 }}>
              <p style={{ fontSize: 11, color: '#777', marginBottom: 4 }}>Preview</p>
              <p style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>
                {invFormat === 'Custom' ? 'YOUR-FORMAT-001' : invFormat}
              </p>
            </div>
            <button onClick={saveInvFormat} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-end' }}>
              <Save size={13} /> Save Format
            </button>
          </div>
        </div>
      )}

      {/* ── Custom Messages ── */}
      {tab === 'messages' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          <div className="card" style={{ padding: 24 }}>
            <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
              <MessageSquare size={16} /> Custom Outreach Messages
            </p>
            <p style={{ fontSize: 12, color: '#777', marginBottom: 20 }}>
              The WhatsApp button on the Leads page picks a message based on the lead&apos;s business niche.
              Leave a niche blank and the built-in AI writer will create a tailored message automatically.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Agency Name</label>
                  <input className="inp" value={msg.agencyName || ''} onChange={e => setMsg(p => ({ ...p, agencyName: e.target.value }))} placeholder="Your agency name" />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Signature</label>
                  <input className="inp" value={msg.signature || ''} onChange={e => setMsg(p => ({ ...p, signature: e.target.value }))} placeholder="One line sign-off" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Agency Website</label>
                  <input className="inp" value={msg.agencyWebsite || ''} onChange={e => setMsg(p => ({ ...p, agencyWebsite: e.target.value }))} placeholder="https://your-agency.com" />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Portfolio Link</label>
                  <input className="inp" value={msg.portfolioUrl || ''} onChange={e => setMsg(p => ({ ...p, portfolioUrl: e.target.value }))} placeholder="https://portfolio..." />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Editing / Drive Link</label>
                  <input className="inp" value={msg.driveUrl || ''} onChange={e => setMsg(p => ({ ...p, driveUrl: e.target.value }))} placeholder="https://drive.google.com/..." />
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 8 }}>
                <input type="checkbox" checked={!!msg.smartMode} onChange={e => setMsg(p => ({ ...p, smartMode: e.target.checked }))}
                  style={{ width: 16, height: 16, accentColor: '#1F1F1F', cursor: 'pointer' }} />
                <span style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={14} /> Smart AI writer for niches without a custom message
                </span>
              </label>

              <div>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Default Message Template (used when Smart AI is off)</label>
                <textarea className="inp" rows={6} value={msg.defaultTemplate || ''} onChange={e => setMsg(p => ({ ...p, defaultTemplate: e.target.value }))} style={{ resize: 'vertical' }} />
                <p style={{ fontSize: 11, color: '#AAA', marginTop: 6 }}>
                  Tokens: {TEMPLATE_TOKENS.map(([token]) => token).join(', ')}
                </p>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 24 }}>
            <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Message by Business Niche</p>
            <p style={{ fontSize: 12, color: '#777', marginBottom: 16 }}>
              Write a custom message for a niche, or leave it blank to let the AI writer handle it.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {Object.keys(NICHE_GROUPS).map(group => (
                <div key={group}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 }}>
                    <label style={{ fontSize: 12, color: '#777' }}>{group}</label>
                    {msg.nicheTemplates?.[group] ? (
                      <button onClick={() => resetNiche(group)} className="btn btn-ghost btn-xs">
                        <RotateCcw size={11} /> Clear
                      </button>
                    ) : (
                      <span style={{ fontSize: 11, color: '#AAA' }}>AI auto-message</span>
                    )}
                  </div>
                  <textarea className="inp" rows={2} value={msg.nicheTemplates?.[group] || ''}
                    onChange={e => setNicheTemplate(group, e.target.value)}
                    placeholder={`Leave blank to auto-write a ${group.toLowerCase()} message`}
                    style={{ resize: 'vertical' }} />
                </div>
              ))}
            </div>
            <button onClick={saveMessages} className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
              <Save size={13} /> Save Messages
            </button>
          </div>

          <div className="card" style={{ padding: 24 }}>
            <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={16} /> Live Preview
            </p>
            <p style={{ fontSize: 12, color: '#777', marginBottom: 16 }}>
              See exactly what the lead will receive before you send it.
            </p>
            <div className="grid grid-cols-2 gap-3" style={{ marginBottom: 14 }}>
              <div>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Business Type</label>
                <select className="inp" value={preview.group} onChange={e => setPreview(p => ({ ...p, group: e.target.value }))}>
                  {Object.keys(NICHE_GROUPS).map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Business Name</label>
                <input className="inp" value={preview.business} onChange={e => setPreview(p => ({ ...p, business: e.target.value }))} />
              </div>
              <div>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>City</label>
                <input className="inp" value={preview.city} onChange={e => setPreview(p => ({ ...p, city: e.target.value }))} />
              </div>
              <div>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Website (optional)</label>
                <input className="inp" value={preview.website} onChange={e => setPreview(p => ({ ...p, website: e.target.value }))} placeholder="https://..." />
              </div>
              <div>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Rating</label>
                <input className="inp" value={preview.rating} onChange={e => setPreview(p => ({ ...p, rating: e.target.value }))} placeholder="4.8" />
              </div>
              <div>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>Reviews</label>
                <input className="inp" value={preview.reviews} onChange={e => setPreview(p => ({ ...p, reviews: e.target.value }))} placeholder="120" />
              </div>
            </div>
            <div style={{ background: '#F3F3F1', borderRadius: 8, padding: '14px 16px', whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.55, maxHeight: 340, overflow: 'auto' }}>
              {previewMessage}
            </div>
          </div>
        </div>
      )}

      {/* ── Profile ── */}
      {tab === 'profile' && (
        <div className="card" style={{ padding: 24, maxWidth: 460 }}>
          <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <User size={16} /> Profile
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#1F1F1F', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800 }}>
              {profile.name?.[0]?.toUpperCase() || 'A'}
            </div>
            {[['name', 'Full Name', 'Your name'], ['email', 'Email', 'your@email.com']].map(([k, l, ph]) => (
              <div key={k}>
                <label style={{ fontSize: 12, color: '#777', display: 'block', marginBottom: 3 }}>{l}</label>
                <input className="inp" value={profile[k] || ''} onChange={fp(k)} placeholder={ph} />
              </div>
            ))}
            <button onClick={saveProfile} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-end' }}>
              <Save size={13} /> Save Profile
            </button>
          </div>
        </div>
      )}

      {/* ── Notifications ── */}
      {tab === 'notifications' && (
        <div className="card" style={{ padding: 24, maxWidth: 460 }}>
          <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bell size={16} /> Notifications
          </p>
          {[
            'Follow-up due reminders', 'Missed follow-up alerts', 'Task deadline alerts',
            'Overdue task warnings', 'Project deadline reminders', 'Invoice due alerts',
            'Payment due reminders', 'Overdue invoice warnings', 'New lead assigned',
            'Payment received confirmations',
          ].map(n => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #F0F0F0' }}>
              <span style={{ fontSize: 13 }}>{n}</span>
              <input type="checkbox" defaultChecked style={{ width: 16, height: 16, accentColor: '#1F1F1F', cursor: 'pointer' }} />
            </div>
          ))}
        </div>
      )}

      {/* ── Appearance ── */}
      {tab === 'appearance' && (
        <div className="appearance-settings">
          <div className="card appearance-panel">
            <div className="appearance-heading">
              <div>
                <h2>Choose your theme</h2>
                <p>Your choice is saved to your account on this device.</p>
              </div>
              <span className="appearance-current">{themePreference === 'system' ? 'System' : themePreference === 'dark' ? 'Dark' : 'Light'}</span>
            </div>
            <div className="appearance-options" role="group" aria-label="Theme preference">
              {[
                { id: 'light', label: 'Light', description: 'Warm surfaces and crisp cards', Icon: Sun },
                { id: 'dark', label: 'Dark', description: 'Comfortable low-light workspace', Icon: Moon },
                { id: 'system', label: 'System Default', description: 'Follow your device preference', Icon: Monitor },
              ].map(({ id, label, description, Icon }) => (
                <button
                  type="button"
                  key={id}
                  className={`appearance-choice ${themePreference === id ? 'selected' : ''}`}
                  onClick={() => onThemeChange(id)}
                  aria-pressed={themePreference === id}
                >
                  <div className="appearance-choice-heading">
                    <span className="appearance-choice-icon"><Icon size={16} aria-hidden="true" /></span>
                    <span>{label}</span>
                    {themePreference === id && <Check size={16} className="appearance-check" aria-label="Selected" />}
                  </div>
                  <p>{description}</p>
                  {id !== 'system' ? (
                    <div className={`theme-preview theme-preview-${id}`} aria-hidden="true">
                      <div className="theme-preview-nav"><span /><i /><i /><i /></div>
                      <div className="theme-preview-content">
                        <div className="theme-preview-card"><b /><em /><em /></div>
                        <div className="theme-preview-card"><b /><em /><em /></div>
                      </div>
                    </div>
                  ) : (
                    <div className="theme-preview theme-preview-system" aria-hidden="true">
                      <span className="theme-preview-half-light" />
                      <span className="theme-preview-half-dark" />
                      <Monitor size={19} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Data Management ── */}
      {tab === 'data' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 560 }}>
          {/* What's stored */}
          <div className="card" style={{ padding: 24 }}>
            <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Your Data</p>
            <p style={{ fontSize: 13, color: '#777', marginBottom: 16 }}>
              All data is stored locally in your browser. Nothing is sent to any server.
              You can add, edit, and delete entries from each section using the forms.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                ['Leads', 'Add from Leads page → Add Lead button'],
                ['Clients', 'Add from Clients page → Add Client button'],
                ['Projects', 'Add from Projects page → Add Project button'],
                ['Tasks', 'Add from Tasks page → Add Task button'],
                ['Invoices', 'Add from Invoices page → Create Invoice button'],
                ['Payments', 'Add from Payments page → Record Payment button'],
                ['Revenue', 'Add from Revenue page → Add Revenue button'],
                ['Expenses', 'Add from Expenses page → Add Expense button'],
                ['To-Dos', 'Add from Common To-Do page → Add To-Do button'],
                ['Team', 'Add from Team page → Add Member button'],
              ].map(([section, hint]) => (
                <div key={section} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid #F5F5F5' }}>
                  <span style={{ fontSize: 13, fontWeight: 600, minWidth: 80 }}>{section}</span>
                  <span style={{ fontSize: 12, color: '#777' }}>{hint}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Clear data */}
          <div className="card" style={{ padding: 24, border: '1px solid rgba(217,83,79,0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
              <AlertTriangle size={20} style={{ color: '#D9534F', flexShrink: 0, marginTop: 2 }} />
              <div>
                <p style={{ fontWeight: 700, fontSize: 15, color: '#D9534F' }}>Clear All Data</p>
                <p style={{ fontSize: 13, color: '#777', marginTop: 4 }}>
                  This will permanently delete all leads, clients, projects, tasks, invoices,
                  payments, revenue, expenses, to-dos, and team members.
                  This action <strong>cannot be undone</strong>.
                </p>
              </div>
            </div>

            {!confirmReset ? (
              <button onClick={() => setConfirmReset(true)} className="btn btn-danger btn-sm">
                <Trash2 size={13} /> Clear All Data
              </button>
            ) : (
              <div style={{ background: 'rgba(217,83,79,0.06)', borderRadius: 8, padding: '14px 16px' }}>
                <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: '#D9534F' }}>
                  Are you absolutely sure? This cannot be undone.
                </p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={handleReset}
                    style={{ background: '#D9534F', color: '#fff', padding: '8px 18px', borderRadius: 8, border: 'none', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                    Yes, Delete Everything
                  </button>
                  <button onClick={() => setConfirmReset(false)} className="btn btn-ghost btn-sm">
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
