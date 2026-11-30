import { useMemo, useState } from 'react'
import { Search, UserRound, Briefcase, Calendar, ArrowLeft, CheckCircle2, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { hashPassword } from '../utils/crypto'
import { uid } from '../store/data'
import toast from 'react-hot-toast'

const EMPTY = { name: '', email: '', phone: '', role: 'Employee', department: 'Operations', status: 'active', password: 'Welcome123' }

export default function Employees() {
  const { team, setTeam, tasks, projects } = useApp()
  const [q, setQ] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState(team[0] || EMPTY)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(EMPTY)

  const openAdd = () => {
    setForm(EMPTY)
    setModalOpen(true)
  }

  const saveEmployee = async () => {
    if (!form.name?.trim()) return toast.error('Name is required')
    if (!form.email?.trim()) return toast.error('Email is required')

    const email = form.email.trim().toLowerCase()
    const password = form.password || 'Welcome123'
    const role = form.role === 'Admin' ? 'admin' : 'employee'

    const users = JSON.parse(localStorage.getItem('arrise_users') || '{}')
    const userId = users[email]?.id || `emp-${uid()}`
    users[email] = {
      id: userId,
      name: form.name.trim(),
      email,
      role,
      status: form.status || 'active',
      passwordHash: await hashPassword(password),
      department: form.department || 'Operations',
      phone: form.phone || '',
      createdAt: Date.now(),
    }
    localStorage.setItem('arrise_users', JSON.stringify(users))

    const member = {
      id: userId,
      name: form.name.trim(),
      email,
      phone: form.phone || '',
      role: form.role || 'Employee',
      department: form.department || 'Operations',
      status: form.status || 'active',
      avatar: form.name.trim().split(' ').map((part) => part[0]).join('').toUpperCase().slice(0, 2),
      createdAt: new Date().toISOString(),
    }

    setTeam((current) => {
      const filtered = current.filter((item) => item.email !== email && item.id !== userId)
      return [member, ...filtered]
    })

    setSelected(member)
    setModalOpen(false)
    toast.success('Employee details saved')
  }

  const employeeRows = useMemo(() => {
    return team
      .filter((member) => {
        const matchesQuery = !q || [member.name, member.email, member.role, member.department].join(' ').toLowerCase().includes(q.toLowerCase())
        const matchesStatus = statusFilter === 'all' || (member.status || 'active') === statusFilter
        return matchesQuery && matchesStatus
      })
      .map((member) => {
        const memberTasks = tasks.filter((task) => {
          const assignee = String(task.assigned || task.assignee || '').toLowerCase()
          const name = String(task.assigneeName || '').toLowerCase()
          const email = String(member.email || '').toLowerCase()
          const full = String(member.name || '').toLowerCase()
          return assignee === email || name === full || assignee === full
        })

        const assignedProjects = projects.filter((project) => {
          const assignees = Array.isArray(project.assignees) ? project.assignees : []
          return assignees.some((entry) => {
            const value = String(entry || '').toLowerCase()
            return value === String(member.email || '').toLowerCase() || value === String(member.name || '').toLowerCase()
          })
        })

        const completed = memberTasks.filter((item) => String(item.status || '').toLowerCase() === 'completed').length
        const pending = memberTasks.filter((item) => String(item.status || '').toLowerCase() !== 'completed').length
        const overdue = memberTasks.filter((item) => {
          const status = String(item.status || '').toLowerCase()
          return status !== 'completed' && item.due && item.due < new Date().toISOString().slice(0, 10)
        }).length

        return {
          ...member,
          projects: assignedProjects,
          tasks: memberTasks,
          completed,
          pending,
          overdue,
          progress: memberTasks.length ? Math.round((completed / memberTasks.length) * 100) : 0,
        }
      })
  }, [team, tasks, projects, q, statusFilter])

  const current = employeeRows.find((item) => item.id === selected?.id) || employeeRows[0] || { ...EMPTY, id: 'empty' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="page-title">Employees</h1>
          <p className="page-sub">{employeeRows.length} team members</p>
        </div>
        <button onClick={openAdd} className="btn btn-primary btn-sm"><Plus size={14} /> Add Employee</button>
      </div>

      {modalOpen && (
        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#667085', marginBottom: 6 }}>Full Name</label>
              <input className="inp" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#667085', marginBottom: 6 }}>Email</label>
              <input className="inp" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#667085', marginBottom: 6 }}>Phone</label>
              <input className="inp" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#667085', marginBottom: 6 }}>Role</label>
              <select className="inp" value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}>
                {['Employee', 'Manager', 'Admin', 'Designer', 'Developer'].map((role) => <option key={role} value={role}>{role}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#667085', marginBottom: 6 }}>Department</label>
              <select className="inp" value={form.department} onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}>
                {['Operations', 'Marketing', 'Design', 'Development', 'Management', 'Sales'].map((department) => <option key={department} value={department}>{department}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#667085', marginBottom: 6 }}>Status</label>
              <select className="inp" value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}>
                {['active', 'inactive', 'suspended'].map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: 12, color: '#667085', marginBottom: 6 }}>Temporary Password</label>
              <input className="inp" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={saveEmployee}>Save Employee</button>
          </div>
        </div>
      )}

      <div className="card" style={{ padding: '14px 16px' }}>
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1" style={{ minWidth: 180 }}>
            <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#AAA' }} />
            <input className="inp" style={{ paddingLeft: 30, fontSize: 13 }} placeholder="Search employees..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="inp" style={{ width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(300px, 0.9fr)', gap: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {employeeRows.length === 0 ? (
            <div className="card" style={{ padding: 24, textAlign: 'center', color: '#666' }}>No employees found</div>
          ) : (
            employeeRows.map((member) => (
              <button
                key={member.id || member.email}
                type="button"
                onClick={() => setSelected(member)}
                style={{
                  border: selected?.id === member.id ? '1px solid #111827' : '1px solid #e5e7eb',
                  background: selected?.id === member.id ? '#f8fafc' : '#fff',
                  borderRadius: 16,
                  padding: 16,
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'grid',
                  gridTemplateColumns: '48px 1fr auto',
                  gap: 12,
                  alignItems: 'center',
                }}
              >
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#111827', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                  {member.name?.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'E'}
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>{member.name || 'Unnamed employee'}</div>
                  <div style={{ fontSize: 12, color: '#667085' }}>{member.role || 'Employee'} · {member.department || 'Operations'}</div>
                </div>
                <div style={{ fontSize: 12, color: '#475467' }}>
                  {member.pending || 0} pending
                </div>
              </button>
            ))
          )}
        </div>

        <div className="card" style={{ padding: 20 }}>
          {current?.id === 'empty' ? (
            <div style={{ color: '#666' }}>No employee selected.</div>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 54, height: 54, borderRadius: '50%', background: '#111827', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                    {current.name?.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'E'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>{current.name}</div>
                    <div style={{ fontSize: 12, color: '#667085' }}>{current.role || 'Employee'} · {current.department || 'Operations'}</div>
                  </div>
                </div>
                <span style={{ fontSize: 11, padding: '5px 8px', background: current.status === 'active' ? '#e7f7ee' : current.status === 'suspended' ? '#fff1d6' : '#f3f4f6', color: '#111827', borderRadius: 999 }}>{current.status || 'active'}</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 12 }}>
                <InfoStat icon={<UserRound size={14} />} label="Email" value={current.email || '—'} />
                <InfoStat icon={<Briefcase size={14} />} label="Projects" value={String(current.projects?.length || 0)} />
                <InfoStat icon={<CheckCircle2 size={14} />} label="Completed" value={String(current.completed || 0)} />
                <InfoStat icon={<Calendar size={14} />} label="Pending" value={String(current.pending || 0)} />
              </div>

              <div style={{ marginTop: 18 }}>
                <div style={{ fontWeight: 700, marginBottom: 10 }}>Assigned Projects</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(current.projects || []).length === 0 ? (
                    <div style={{ fontSize: 13, color: '#667085' }}>No project assignments yet.</div>
                  ) : (
                    current.projects.slice(0, 3).map((project) => (
                      <div key={project.id || project.name} style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: '10px 12px' }}>
                        <div style={{ fontWeight: 600 }}>{project.name}</div>
                        <div style={{ fontSize: 12, color: '#667085' }}>{project.status || 'Active'} · {project.deadline || 'No deadline'}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <div style={{ fontWeight: 700, marginBottom: 10 }}>Assigned Tasks</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(current.tasks || []).length === 0 ? (
                    <div style={{ fontSize: 13, color: '#667085' }}>No assigned tasks.</div>
                  ) : (
                    current.tasks.slice(0, 4).map((task) => (
                      <div key={task.id || task.title} style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: '10px 12px' }}>
                        <div style={{ fontWeight: 600 }}>{task.title || 'Untitled task'}</div>
                        <div style={{ fontSize: 12, color: '#667085' }}>{task.status || 'To-Do'} · {task.due || 'No due date'}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function InfoStat({ icon, label, value }) {
  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: '10px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#475467', fontSize: 12 }}>
        {icon}
        <span>{label}</span>
      </div>
      <div style={{ marginTop: 8, fontWeight: 700, wordBreak: 'break-word' }}>{value}</div>
    </div>
  )
}
