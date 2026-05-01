import AdminLayout from './AdminLayout'
import { useMemo, useState } from 'react'
import { admin } from './adminData'
import { useRecipesData } from '../../hooks/useRecipesData'
import { useUsersData } from '../../hooks/useUsersData'

export default function AdminDashboard() {
  const { recipes } = useRecipesData()
  const { users } = useUsersData()
  const [search, setSearch] = useState('')
  const stats = [
    { label: 'Total Users', value: users.length },
    { label: 'Total Recipes', value: recipes.length },
    { label: 'Flagged Reports', value: admin.pendingReports },
    { label: 'Active Chefs', value: users.filter((item) => item.role === 'chef' && item.status === 'active').length },
    { label: 'Banned Users', value: users.filter((item) => item.status === 'banned').length },
  ]
  const recentUsers = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users
    return users.filter((u) => `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q))
  }, [users, search])

  return (
    <AdminLayout
      title="Admin Dashboard"
      subtitle="Platform overview and moderation insights."
      action={<button className="admin-btn">+ Create Alert</button>}
    >
      <section className="admin-grid admin-grid-5" style={{ marginBottom: 14 }}>
        {stats.map((item) => (
          <article key={item.label} className="admin-card" style={{ padding: 12 }}>
            <p style={{ fontSize: 13 }}>{item.label}</p>
            <h3 className="admin-h3" style={{ marginTop: 4 }}>
              {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
            </h3>
          </article>
        ))}
      </section>

      <section className="admin-grid admin-grid-2">
        <article className="admin-card" style={{ padding: 14 }}>
          <h3 className="admin-h3">Recent Users</h3>
          <input
            className="admin-input"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ marginTop: 10 }}
          />
          <table className="admin-table" style={{ marginTop: 10 }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={u.role === 'chef' ? 'admin-badge green' : 'admin-badge red'}>
                      {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                    </span>
                  </td>
                  <td>
                    <span className={u.status === 'active' ? 'admin-badge green' : 'admin-badge red'}>
                      {u.status.charAt(0).toUpperCase() + u.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {recentUsers.length === 0 ? <p style={{ marginTop: 8, color: '#666' }}>No matching users.</p> : null}
        </article>

        <aside className="admin-grid">
          <article className="admin-card" style={{ padding: 14 }}>
            <h3 className="admin-h3">Flagged Reports</h3>
            <p style={{ marginTop: 8 }}>12 reports need moderation today.</p>
            <button className="admin-btn" style={{ marginTop: 10 }}>
              Review Reports
            </button>
          </article>

          <article className="admin-card" style={{ padding: 14 }}>
            <h3 className="admin-h3">Platform Activity</h3>
            <p style={{ marginTop: 8 }}>
              15,430 weekly views and consistent engagement growth.
            </p>
          </article>
        </aside>
      </section>
    </AdminLayout>
  )
}
