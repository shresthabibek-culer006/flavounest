import AdminLayout from './AdminLayout'
import { useMemo, useState } from 'react'
import { useRecipesData } from '../../hooks/useRecipesData'

export default function AdminManageRecipes() {
  const { recipes } = useRecipesData()
  const [search, setSearch] = useState('')
  const filteredRecipes = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return recipes
    return recipes.filter((recipe) =>
      `${recipe.title} ${recipe.chefName} ${recipe.category}`.toLowerCase().includes(q)
    )
  }, [recipes, search])
  return (
    <AdminLayout
      title="Manage All Recipes"
      subtitle="Review, delete, and manage recipes platform-wide."
      action={<button className="admin-btn">Export Data</button>}
    >
      <section className="admin-card" style={{ padding: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 10, marginBottom: 10 }}>
          <input
            className="admin-input"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="admin-select">
            <option>All Categories</option>
          </select>
          <select className="admin-select">
            <option>All Status</option>
          </select>
          <select className="admin-select">
            <option>All Chefs</option>
          </select>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Recipe</th>
              <th>Chef</th>
              <th>Category</th>
              <th>Date Added</th>
              <th>Views</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecipes.map((recipe) => (
              <tr key={recipe.id}>
                <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    style={{ width: 42, height: 42, borderRadius: 8, objectFit: 'cover' }}
                  />
                  {recipe.title}
                </td>
                <td>{recipe.chefName}</td>
                <td>
                  <span className="admin-badge green">{recipe.category}</span>
                </td>
                <td>{recipe.dateLabel}</td>
                <td>{recipe.views.toLocaleString()}</td>
                <td>
                  <span className={recipe.status === 'published' ? 'admin-badge green' : 'admin-badge red'}>
                    {recipe.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>
                  <a className="admin-link" href="#">
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredRecipes.length === 0 ? <p style={{ marginTop: 12, color: '#666' }}>No matching recipes.</p> : null}
      </section>
    </AdminLayout>
  )
}
