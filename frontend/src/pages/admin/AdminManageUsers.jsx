import AdminLayout from './AdminLayout'
import { useMemo, useState } from 'react'
import { useUsersData } from '../../hooks/useUsersData'

export default function AdminManageUsers() {
  const { users, updateUserStatus } = useUsersData()
  const [search, setSearch] = useState('')
  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users
    return users.filter((u) => `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q))
  }, [users, search])
  return (
    <AdminLayout
      title="Manage Users"
      subtitle="View and manage all registered users."
      action={<button className="admin-btn">+ Add User</button>}
    >
      <section className="admin-card" style={{ padding: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 10, marginBottom: 10 }}>
          <input
            className="admin-input"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="admin-select">
            <option>All Roles</option>
            <option>Chef</option>
            <option>User</option>
          </select>
          <select className="admin-select">
            <option>All Status</option>
            <option>Active</option>
            <option>Banned</option>
          </select>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Date Joined</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span className={u.role === 'chef' ? 'admin-badge green' : 'admin-badge red'}>
                    {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                  </span>
                </td>
                <td>{u.joined}</td>
                <td>
                  <span className={u.status === 'active' ? 'admin-badge green' : 'admin-badge red'}>
                    {u.status.charAt(0).toUpperCase() + u.status.slice(1)}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="admin-btn"
                    style={{ padding: '6px 10px', fontSize: 12 }}
                    onClick={() => updateUserStatus(u.id, u.status === 'active' ? 'banned' : 'active')}
                  >
                    {u.status === 'active' ? 'Ban' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 ? <p style={{ marginTop: 12, color: '#666' }}>No matching users.</p> : null}
      </section>
    </AdminLayout>
  )
}
