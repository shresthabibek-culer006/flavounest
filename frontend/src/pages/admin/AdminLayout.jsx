import { NavLink } from 'react-router-dom'
import './admin.css'

const links = [
  { label: 'Dashboard', to: '/admin/dashboard' },
  { label: 'Manage Recipes', to: '/admin/manage-recipes' },
  { label: 'Manage Users', to: '/admin/manage-users' },
  { label: 'Profile', to: '/admin/profile' },
]

export default function AdminLayout({ title, subtitle, action, children }) {
  return (
    <div className="admin-app">
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <div className="admin-logo">
            Flavour<span>Nest</span>
          </div>
          <p style={{ fontSize: 11, marginTop: 4, letterSpacing: '0.1em', color: '#a2a2a2' }}>
            ADMIN PANEL
          </p>
          <nav className="admin-nav">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="admin-main">
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div>
              <h1 className="admin-h2">{title}</h1>
              {subtitle ? <p style={{ marginTop: 5 }}>{subtitle}</p> : null}
            </div>
            {action}
          </header>
          {children}
        </main>
      </div>
    </div>
  )
}
