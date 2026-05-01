import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AdminLayout from './AdminLayout'
import { admin } from './adminData'
import { useUsersData } from '../../hooks/useUsersData'
import { useRecipesData } from '../../hooks/useRecipesData'

export default function AdminProfile() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { users } = useUsersData()
  const { recipes } = useRecipesData()
  const handleLogout = () => {
    logout()
    navigate('/login', { state: { message: 'Logged out successfully.' } })
  }
  return (
    <AdminLayout title="Admin Profile" subtitle="System administrator profile and controls.">
      <section className="admin-card" style={{ overflow: 'hidden' }}>
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80"
          alt="Admin cover"
          style={{ width: '100%', height: 170, objectFit: 'cover' }}
        />
        <div style={{ padding: 16 }}>
          <h3 className="admin-h3">{admin.name}</h3>
          <p style={{ marginTop: 6 }}>Full access administrator account.</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
            <span className="admin-badge green">{users.length.toLocaleString()} Users</span>
            <span className="admin-badge red">{recipes.length.toLocaleString()} Recipes</span>
            <span className="admin-badge green">{admin.pendingReports} Reports</span>
          </div>
          <button className="admin-btn" style={{ marginTop: 12 }} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>
    </AdminLayout>
  )
}
