import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useRecipesData } from '../../hooks/useRecipesData'
import ChefLayout from './ChefLayout'

export default function ChefProfile() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { recipes } = useRecipesData()
  const chefRecipes = recipes.filter(
    (recipe) =>
      recipe.createdBy === user?.id ||
      recipe.chefName?.toLowerCase().includes((user?.fullName || '').toLowerCase())
  )
  const totalViews = chefRecipes.reduce((sum, item) => sum + (item.views || 0), 0)
  const handleLogout = () => {
    logout()
    navigate('/login', { state: { message: 'Logged out successfully.' } })
  }

  return (
    <ChefLayout title="Chef Profile" subtitle="Your public chef profile and recipes.">
      <section className="chef-card" style={{ overflow: 'hidden', marginBottom: 16 }}>
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80"
          alt="Chef cover"
          style={{ width: '100%', height: 160, objectFit: 'cover' }}
        />
        <div style={{ padding: 16 }}>
          <h2 className="chef-heading-md">{user?.fullName || 'Chef User'}</h2>
          <p style={{ marginTop: 4 }}>Chef Account</p>
          <p style={{ marginTop: 10 }}>Manage your recipes and monitor performance in one place.</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
            <span className="chef-badge green">{chefRecipes.length} Recipes</span>
            <span className="chef-badge red">Chef Role</span>
            <span className="chef-badge green">{totalViews.toLocaleString()} Total Views</span>
          </div>
          <button className="chef-btn" style={{ marginTop: 12 }} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>

      <section className="chef-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
        {chefRecipes.slice(0, 4).map((recipe) => (
          <article key={recipe.id} className="chef-card" style={{ overflow: 'hidden' }}>
            <img
              src={recipe.image}
              alt={recipe.title}
              style={{ width: '100%', height: 180, objectFit: 'cover' }}
            />
            <div style={{ padding: 12 }}>
              <h3 style={{ margin: 0, fontFamily: 'Fraunces, serif' }}>{recipe.title}</h3>
              <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                <span className="chef-badge green">{recipe.category}</span>
                <span className="chef-badge red">{recipe.status === 'published' ? 'Published' : 'Draft'}</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </ChefLayout>
  )
}
