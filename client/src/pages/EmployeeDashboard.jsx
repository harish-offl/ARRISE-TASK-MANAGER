import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'

export default function EmployeeDashboard({ dark = false }) {
  const { user } = useAuth()
  const { tasks, projects, todos } = useApp()

  const theme = dark
    ? {
        panel: '#1a1a1a',
        panelSoft: '#161616',
        border: 'rgba(255,255,255,0.08)',
        text: '#f5f7fa',
        muted: '#b7c0ca',
        subText: '#dfe7ef',
        shadow: '0 10px 20px rgba(0,0,0,0.22)',
      }
    : {
        panel: '#ffffff',
        panelSoft: '#f8fafc',
        border: '#e5e7eb',
        text: '#111827',
        muted: '#5b6470',
        subText: '#374151',
        shadow: '0 10px 20px rgba(15, 23, 42, 0.04)',
      }

  const cardStyle = {
    background: theme.panel,
    border: `1px solid ${theme.border}`,
    borderRadius: 16,
    padding: '18px 20px',
    boxShadow: theme.shadow,
    color: theme.text,
  }

  const myTasks = tasks.filter(task => String(task.assignee || task.owner || '').toLowerCase() === String(user?.email || '').toLowerCase() || String(task.assigneeName || '').toLowerCase() === String(user?.name || '').toLowerCase())
  const assignedProjects = projects.filter(project => {
    const assigned = Array.isArray(project.assignees) ? project.assignees : []
    return assigned.some(a => String(a).toLowerCase() === String(user?.email || '').toLowerCase() || String(a).toLowerCase() === String(user?.name || '').toLowerCase())
  })

  const counts = {
    myTasks: myTasks.length,
    inProgress: myTasks.filter(t => String(t.status || '').toLowerCase() === 'in progress').length,
    dueToday: myTasks.filter(t => t.dueDate && new Date(t.dueDate).toDateString() === new Date().toDateString()).length,
    completed: myTasks.filter(t => String(t.status || '').toLowerCase() === 'completed').length,
    todos: todos.length,
    projects: assignedProjects.length,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title" style={{ color: theme.text }}>ARRISE Digital</h1>
        <p className="page-sub" style={{ color: theme.muted }}>Welcome back, {user?.name?.split(' ')[0] || 'Employee'}.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {[
          ['My Tasks', counts.myTasks],
          ['In Progress', counts.inProgress],
          ['Due Today', counts.dueToday],
          ['Completed', counts.completed],
        ].map(([label, value]) => (
          <div key={label} style={cardStyle}>
            <div style={{ color: theme.muted, fontSize: 13 }}>{label}</div>
            <div style={{ fontSize: 30, fontWeight: 800, marginTop: 8, color: theme.text }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 12px', fontSize: 17, color: theme.text }}>My Projects</h3>
          {assignedProjects.length === 0 ? (
            <p style={{ color: theme.muted, margin: 0 }}>No assigned projects yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {assignedProjects.slice(0, 4).map(project => (
                <div key={project.id || project.name} style={{ border: `1px solid ${theme.border}`, borderRadius: 10, padding: 10, background: theme.panelSoft }}>
                  <div style={{ fontWeight: 600, color: theme.text }}>{project.name || 'Untitled project'}</div>
                  <div style={{ color: theme.muted, fontSize: 12, marginTop: 4 }}>{project.status || 'Active'}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 12px', fontSize: 17, color: theme.text }}>Today's Overview</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: theme.subText }}><span>Assigned tasks</span><strong style={{ color: theme.text }}>{counts.myTasks}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: theme.subText }}><span>Projects</span><strong style={{ color: theme.text }}>{counts.projects}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: theme.subText }}><span>To-dos</span><strong style={{ color: theme.text }}>{counts.todos}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: theme.subText }}><span>Completed</span><strong style={{ color: theme.text }}>{counts.completed}</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}
