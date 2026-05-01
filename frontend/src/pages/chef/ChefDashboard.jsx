import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useRecipesData } from '../../hooks/useRecipesData'
import ChefLayout from './ChefLayout'
import { quickActions } from './chefData'

export default function ChefDashboard() {
  const { user } = useAuth()
  const { recipes } = useRecipesData()
  const [search, setSearch] = useState('')
  const chefRecipes = recipes.filter(
    (recipe) =>
      recipe.createdBy === user?.id ||
      recipe.chefName?.toLowerCase().includes((user?.fullName || '').toLowerCase())
  )
  const stats = [
    { label: 'Total Recipes', value: chefRecipes.length },
    { label: 'Total Views', value: chefRecipes.reduce((sum, item) => sum + (item.views || 0), 0).toLocaleString() },
    { label: 'Published', value: chefRecipes.filter((item) => item.status === 'published').length },
    { label: 'Drafts', value: chefRecipes.filter((item) => item.status !== 'published').length },
  ]
  const recentFiltered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = chefRecipes.slice(0, 8)
    if (!q) return list.slice(0, 4)
    return list.filter((r) => `${r.title} ${r.category}`.toLowerCase().includes(q)).slice(0, 4)
  }, [chefRecipes, search])

  return (
    <ChefLayout
      title={`Welcome back, ${user?.fullName || 'Chef'} 👋`}
      subtitle="Here's what's happening with your recipes today."
      action={<Link to="/chef/add-recipe"><button className="chef-btn">+ Add New Recipe</button></Link>}
    >
      <section className="chef-grid chef-grid-4" style={{ marginBottom: 16 }}>
        {stats.map((item) => (
          <article key={item.label} className="chef-card" style={{ padding: 14 }}>
            <p style={{ fontSize: 13 }}>{item.label}</p>
            <h3 className="chef-heading-md" style={{ marginTop: 6 }}>
              {item.value}
            </h3>
          </article>
        ))}
      </section>

      <section className="chef-grid chef-grid-2">
        <article className="chef-card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="chef-heading-md">Recent Recipes</h3>
            <Link className="chef-link-green" to="/chef/manage-recipes">
              View all
            </Link>
          </div>
          <input
            className="chef-input"
            placeholder="Search recent recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ marginTop: 10 }}
          />
          <table className="chef-table" style={{ marginTop: 10 }}>
            <thead>
              <tr>
                <th>Image</th>
                <th>Recipe</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentFiltered.map((recipe) => (
                <tr key={recipe.id}>
                  <td>
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover' }}
                    />
                  </td>
                  <td>{recipe.title}</td>
                  <td>
                    <span className="chef-badge green">{recipe.category}</span>
                  </td>
                  <td>{recipe.dateLabel}</td>
                  <td>
                    <span className={`chef-badge ${recipe.status === 'published' ? 'green' : 'red'}`}>
                      {recipe.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {recentFiltered.length === 0 ? <p style={{ marginTop: 10, color: '#666' }}>No matching recipe.</p> : null}
        </article>

        <aside className="chef-grid" style={{ gap: 16 }}>
          <article className="chef-card" style={{ padding: 16 }}>
            <h3 className="chef-heading-md">Quick Actions</h3>
            <div className="chef-grid" style={{ marginTop: 12, gap: 10 }}>
              {quickActions.map((action) => (
                <Link key={action.to} to={action.to}>
                  <button className="chef-btn" style={{ width: '100%' }}>
                    {action.label}
                  </button>
                </Link>
              ))}
            </div>
          </article>

          <article className="chef-card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <h3 className="chef-heading-md">Recent Reviews</h3>
              <span>{chefRecipes.length * 4} total</span>
            </div>
            <p style={{ marginBottom: 10 }}>
              <strong>Sarah M.</strong> - "Absolutely loved this recipe!"
            </p>
            <p>
              <strong>James T.</strong> - "Straightforward and delicious."
            </p>
          </article>
        </aside>
      </section>
    </ChefLayout>
  )
}
