import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './chef.css'

const navItems = [
  { label: 'Dashboard', to: '/chef/dashboard' },
  { label: 'Manage Recipes', to: '/chef/manage-recipes' },
  { label: 'Add Recipe', to: '/chef/add-recipe' },
  { label: 'My Profile', to: '/chef/profile' },
]

export default function ChefLayout({ title, subtitle, action, children }) {
  const { user } = useAuth()
  return (
    <div className="chef-app">
      <div className="chef-shell">
        <aside className="chef-sidebar">
          <div className="chef-logo">
            Flavour<span className="nest">Nest</span>
          </div>
          <p style={{ marginTop: 4, fontSize: 11, letterSpacing: '0.1em', color: '#9e9e9e' }}>
            RECIPE & CHEF PORTAL
          </p>

          <nav className="chef-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `chef-nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ marginTop: 'auto' }} className="chef-card">
            <div style={{ padding: 12 }}>
              <div style={{ fontWeight: 800 }}>{user?.fullName || 'Chef User'}</div>
              <div style={{ fontSize: 13, color: '#595959' }}>Chef Account</div>
            </div>
          </div>
        </aside>

        <main className="chef-main">
          <header style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <h1 className="chef-heading-lg">{title}</h1>
              {subtitle ? <p style={{ marginTop: 6, fontSize: 16 }}>{subtitle}</p> : null}
            </div>
            {action}
          </header>
          {children}
        </main>
      </div>
    </div>
  )
}
