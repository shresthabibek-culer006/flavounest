import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useRecipesData } from '../../hooks/useRecipesData'
import ChefLayout from './ChefLayout'

export default function ChefManageRecipes() {
  const { user } = useAuth()
  const { recipes } = useRecipesData()
  const [search, setSearch] = useState('')
  const chefRecipes = recipes.filter(
    (recipe) =>
      recipe.createdBy === user?.id ||
      recipe.chefName?.toLowerCase().includes((user?.fullName || '').toLowerCase())
  )
  const filteredRecipes = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return chefRecipes
    return chefRecipes.filter((recipe) =>
      [recipe.title, recipe.category, recipe.status]
        .join(' ')
        .toLowerCase()
        .includes(q)
    )
  }, [chefRecipes, search])

  return (
    <ChefLayout
      title="Manage Recipes"
      subtitle="View, edit, and manage all your recipes."
      action={<Link to="/chef/add-recipe"><button className="chef-btn">+ Add New Recipe</button></Link>}
    >
      <section className="chef-card" style={{ padding: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, gap: 12 }}>
          <input
            className="chef-input"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="chef-select" style={{ maxWidth: 160 }}>
            <option>All Categories</option>
            <option>Italian</option>
            <option>Desserts</option>
            <option>Seafood</option>
          </select>
        </div>

        <table className="chef-table">
          <thead>
            <tr>
              <th>Recipe</th>
              <th>Category</th>
              <th>Date Added</th>
              <th>Views</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecipes.map((recipe) => (
              <tr key={recipe.id}>
                <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 8 }}
                  />
                  {recipe.title}
                </td>
                <td>
                  <span className="chef-badge green">{recipe.category}</span>
                </td>
                <td>{recipe.dateLabel}</td>
                <td>{recipe.views.toLocaleString()}</td>
                <td>${recipe.price.toFixed(2)}</td>
                <td>
                  <span className={`chef-badge ${recipe.status === 'published' ? 'green' : 'red'}`}>
                    {recipe.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>
                  <Link to={`/chef/recipes/${recipe.id}`} className="chef-link-green">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredRecipes.length === 0 ? (
          <p style={{ marginTop: 12, color: '#666' }}>No recipes found for "{search}".</p>
        ) : null}
      </section>
    </ChefLayout>
  )
}
